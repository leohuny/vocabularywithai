const ALLOWED_ORIGIN = "https://leohuny.github.io";
const MODEL = "gemini-3.8-flash"; // Fixed model; no paid-model fallback.
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = {
      "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (origin !== ALLOWED_ORIGIN) return reply({error:"허용되지 않은 사이트입니다."},403,headers);
    const url = new URL(request.url);
    if (url.pathname !== "/extract") return reply({service:"Vocabulary Atelier AI",status:"ready"},200,headers);
    if (request.method !== "POST") return reply({error:"POST 요청만 허용됩니다."},405,headers);
    if (!env.GEMINI_API_KEY) return reply({error:"Worker Secret GEMINI_API_KEY가 설정되지 않았습니다."},503,headers);
    try {
      const body = await request.json();
      const images = body.images;
      if (!Array.isArray(images) || images.length < 1 || images.length > 5) return reply({error:"사진은 1~5장까지 보낼 수 있습니다."},400,headers);
      let total = 0;
      const parts = [];
      for (const image of images) {
        if (!image || !["image/jpeg","image/png","image/webp"].includes(image.mimeType) || typeof image.data !== "string") return reply({error:"JPG, PNG, WebP 이미지만 지원합니다."},400,headers);
        total += image.data.length;
        if (image.data.length > 8_400_000 || total > 16_800_000) return reply({error:"사진 용량이 너무 큽니다. 크기를 줄여 다시 시도하세요."},413,headers);
        parts.push({inline_data:{mime_type:image.mimeType,data:image.data}});
      }
      parts.unshift({text:"당신은 영어 교재 어휘 추출 도우미입니다. 첨부한 사진에서 실제로 인쇄된 영어 단어와 자주 쓰이는 숙어/구동사만 추출하세요. 문장 전체, 페이지 번호, 지시문, 고유명사, 불명확한 글자는 제외하고 중복은 합치세요. 각 항목은 문맥상 정확한 한국어 뜻, 품사(한국어), IPA, 짧고 자연스러운 영어 예문, 예문의 한국어 번역을 제공합니다. IPA를 확신할 수 없으면 빈 문자열로 둡니다. 사진에 없는 단어를 추측하지 마세요. 출력은 JSON 객체만 허용하며 형식은 {\"words\":[{\"word\":\"abandon\",\"meaning\":\"포기하다\",\"partOfSpeech\":\"동사\",\"ipa\":\"əˈbændən\",\"example\":\"He abandoned the plan.\",\"translation\":\"그는 그 계획을 포기했다.\"}]} 입니다. 최대 80개입니다."});
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+MODEL+":generateContent",{
        method:"POST",
        headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
        body:JSON.stringify({contents:[{role:"user",parts}],generationConfig:{responseMimeType:"application/json",temperature:0.2,maxOutputTokens:8192}})
      });
      const result = await upstream.json();
      if (!upstream.ok) {
        if (upstream.status === 429) return reply({error:"Gemini 무료 사용 한도에 도달했습니다. 한도가 초기화될 때까지 기다려 주세요. 유료 전환은 하지 않습니다."},429,headers);
        if (upstream.status === 403) return reply({error:"이 Google 프로젝트에서 Gemini 무료 API 이용이 허용되지 않습니다. 결제 연결이나 유료 전환은 하지 말고 여기서 중단해 주세요."},403,headers);
        return reply({error:"Gemini가 요청을 처리하지 못했습니다. 사진 형식과 API 무료 이용 가능 여부를 확인하세요."},502,headers);
      }
      const text = (result.candidates?.[0]?.content?.parts || []).map(p=>p.text || "").join("");
      let parsed;
      try { parsed = JSON.parse(text); } catch { return reply({error:"AI 결과를 JSON으로 읽지 못했습니다. 사진을 나누어 다시 시도하세요."},502,headers); }
      const words = Array.isArray(parsed.words) ? parsed.words.slice(0,80).filter(w=>w && typeof w.word==="string" && /^[A-Za-z][A-Za-z' -]*$/.test(w.word.trim())) : [];
      return reply({words},200,headers);
    } catch (e) {
      return reply({error:"요청을 처리하지 못했습니다. 네트워크와 사진을 확인하세요."},400,headers);
    }
  }
};
function reply(data,status,headers){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8",...headers}})}
