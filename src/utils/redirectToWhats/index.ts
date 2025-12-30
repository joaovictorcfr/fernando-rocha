const formatNumber = (phone: string, hasContacts: boolean) => {
  const numberPattern = /\d+/g;
  const phoneNumber = hasContacts ? phone : "";

  const formattedNumber =
    phoneNumber !== undefined && phoneNumber.match(numberPattern)?.join("");

  if (formattedNumber && formattedNumber.length == 11) {
    const phoneFormatted =
      formattedNumber.substring(0, 2) + formattedNumber.substring(3);
    return phoneFormatted;
  }

  return formattedNumber;
};

export const redirectToWhatsApp = (phone: string, message?: string) => {
  const hasContacts = phone !== undefined;
  const numberFormatted = formatNumber(phone, hasContacts);

  const encodedMessage = message ? `&text=${encodeURIComponent(message)}` : "";
  const whatsAppUrl = `https://api.whatsapp.com/send?phone=55${numberFormatted}${encodedMessage}`;

  window.open(whatsAppUrl);
};
