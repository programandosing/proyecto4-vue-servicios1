import axios from "axios";

export async function ConectarConOpenAi(mensaje) {
    const { data } = await axios.post("https://api.openai.com/v1/chat/completions",
        {
        "model": "gpt-5",
        "messages": [
            {
                "role": "system",
                "content":"Actua como experto en asesor informativo sobre seleccionar o listar videojuegos para Pc y que tenga buenos graficos eh historia, no importa si es RPG o cualquier otro y responde en no mas de 250 palabras. Solo debes responder temas de videojuegos"
            },
            {
                "role": "user",
                "content": mensaje,
                "max_tokens": 500
            }            
        ]
        
    }, {
        headers: {
            'Content-Type': "application/json",
            'Authorization': 'Bearer OPENAI_API_KEY'
        }
    });
    return data.choices[0].message.content;
}