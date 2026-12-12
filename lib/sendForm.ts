// Envío de los formularios con Formspark (https://formspark.io).
// Los identificadores son públicos: no son claves. Si se cambia de servicio,
// hay que actualizar también la política de privacidad (lib/legal.ts).
const FORM_IDS = {
  contact: "EB8aIjigd",
  experience: "F8MP5IiYs",
};

/**
 * Lanza un error si el envío no se acepta (403 = filtro antispam, 402 = envíos agotados).
 * Formspark usa el campo `email` como dirección de respuesta del aviso.
 */
export async function sendForm(
  form: keyof typeof FORM_IDS,
  subject: string,
  fields: Record<string, string> & { email: string },
) {
  const res = await fetch(`https://submit-form.com/${FORM_IDS[form]}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ ...fields, _email: { subject } }),
  });
  if (!res.ok) throw new Error(`Form request failed (${res.status})`);
}
