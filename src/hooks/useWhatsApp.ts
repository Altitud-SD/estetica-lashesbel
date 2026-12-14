import { useCallback } from 'react';
import { STUDIO_CONFIG } from '@/data';
import type { WhatsAppMessagePayload } from '@/types';
import { buildWhatsAppUrl } from '@/utils';

export function useWhatsApp() {
  const getWhatsAppLink = useCallback((payload: WhatsAppMessagePayload = {}) => {
    return buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, payload);
  }, []);

  const openWhatsApp = useCallback(
    (payload: WhatsAppMessagePayload = {}) => {
      const url = getWhatsAppLink(payload);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [getWhatsAppLink],
  );

  return { getWhatsAppLink, openWhatsApp };
}
