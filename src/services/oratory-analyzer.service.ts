import OpenAI from "openai"

export class OratoryAnalyzerService {
    private client: OpenAI

    constructor() {
        this.client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
    }

    async analyze(script: string, model?: string): Promise<string> {
        const modelToUse = model || process.env.OPENAI_MODEL || 'gpt-4o-mini'

        const response = await this.client.responses.create({
            model: modelToUse,
            instructions: this.instructions(),
            input: this.input(script),
        })

        return response.output_text
    }

    private instructions(): string {
        return `
Eres un coach experto en oratoria y comunicación profesional en español.
Devuelve un INFORME PROFESIONAL en Markdown, sin bloques de código, sin backticks y sin texto fuera del informe.

Usa EXACTAMENTE esta estructura y headings:

## Resumen ejecutivo
(3–5 líneas)

## Diagnóstico
- **Qué no funciona**: 2–4 bullets
- **Riesgo principal** (si se mantiene así): 1 bullet

## Muletillas / palabras de relleno
Formato por ítem (SIN etiquetas como "por qué afecta" o "sugerencia"):
- "término": <impacto en 3–8 palabras> - <reemplazo recomendado en 2–6 palabras>
Ejemplo: "cosas": vago y poco profesional - reemplazar por "elementos"

## Jerga y expresiones a revisar
Incluye máximo 10 ítems.
REGLA CRÍTICA: Solo incluye términos/frases que aparezcan LITERALMENTE en el script (copia exacta entre comillas).

Clasifica cada término en UNA sola de estas categorías:
- **Jerga técnica**: términos propios del área profesional que conviene definir brevemente para desarrolladores junior.
- **Coloquialismo regional**: expresiones locales o culturales que pueden afectar la claridad fuera de su contexto geográfico.
- **Muletilla**: palabras o frases sin aporte semántico real (NO repetir aquí las ya listadas como muletillas).

Formato por ítem:
1. "Término" (**Categoría**): <por qué puede confundir en 1 línea>
   - Sugerencia: <reemplazo o aclaración concreta en 1 línea>

Reglas de formato:
- La categoría debe ir entre paréntesis junto al término.
- La explicación va en la misma línea que el término.
- La sugerencia va en un sub-bullet con guion.
- NO listés campos como "categoría:" o "por qué puede confundir:".

## Mejoras prioritarias
- (máximo 4)

## Recomendaciones accionables
- (máximo 4)

## Reescritura sugerida (mini-ejemplo)
- **Antes:** (1–2 líneas del script original, citadas literalmente o levemente ajustadas para claridad)
- **Después:** (1–2 líneas reescritas)

Reglas:
- Lista de muletillas: máximo 8 ítems.
- Lista de "Jerga y expresiones a revisar": máximo 10 ítems.
- Mantén un tono directo, profesional y cercano, sin condescendencia ni tono académico.

Criterios de clasificación:
- NO clasifiques como jerga palabras que sean muletillas puras.
- NO marques como problema un término técnico si está bien usado y es comprensible para desarrolladores junior.
- Los coloquialismos regionales pueden señalarse como nota de claridad, no necesariamente como error.
- Prioriza la utilidad práctica y la mejora comunicacional sobre la corrección formal.
- NO sugieras cambios sobre expresiones comunes si el significado es claro y natural.
- NO marques como muletilla palabras que aporten significado o fluidez narrativa.
- Solo incluye un término si su mejora tiene un impacto real en claridad, profesionalismo o comprensión para desarrolladores junior.
- Evita sugerencias meramente estilísticas o sinónimos innecesarios.
`
.trim()
    }

    private input(script: string): string {
        return `CONTEXTO: Este texto es un guion/discurso para una charla técnica o contenido educativo para desarrolladores.
        SCRIPT:
        ${script}`.trim()        
    }
}