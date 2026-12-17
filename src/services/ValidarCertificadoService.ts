
import { API_CONFIG } from "@/config/api.config";
import type { IValidarCertificadoRequest } from "@/types/IValidarCertificadoRequest";
import type { IValidarCertificadoResponse } from "@/types/IValidarCertificadoResponse";

export const ValidarCertificadoService = {
    async validarCertificado(
        payload: IValidarCertificadoRequest
    ): Promise<IValidarCertificadoResponse> {
        try {
            const response = await fetch(
                API_CONFIG.getUrl(API_CONFIG.ENDPOINTS.VALIDAR_CERTIFICADO),
                {
                    method: "POST",
                    headers: {
                        ...API_CONFIG.OPTIONS.headers,
                        "Content-Type": "application/json",
                    },
                    mode: "cors",
                    credentials: "same-origin",
                    body: JSON.stringify({
                        NumIde: payload.numIde.trim(),
                        CorreoElectronico: payload.correoElectronico.trim(),
                    }),
                }
            );

            const data: IValidarCertificadoResponse = await response.json().catch(() => ({
                error: true,
                mensaje: "Error al procesar la respuesta del servidor.",
            }));

            if (!response.ok || data.error) {
                throw new Error(data.mensaje || "No fue posible validar los datos ingresados.");
            }

            return data;
        } catch (error) {
            console.error("Error en ValidarCertificadoService.validarCertificado:", error);
            throw error;
        }
    },
};