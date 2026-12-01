export default function fbEvent(
  eventName,
  userData = {
    phone: '',
    email: '',
    externalID: ''
  },
  eventID = crypto.randomUUID(),
  clientData = {}
) {
  const standardEvents = ['PageView', 'Purchase', 'Lead', 'Contact', 'CompleteRegistration', 'InitiateCheckout'];
  const isStandard = standardEvents.includes(eventName);
  const id = String(eventID);

  try {
    if (typeof fbq !== 'undefined') {
      fbq(isStandard ? 'track' : 'trackCustom', eventName, clientData, { eventID: id });
    }
  } catch (err) {
    console.error('fbq error:', err);
  }

  const payload = JSON.stringify({
    eventName,
    eventID: id,
    user: {
      ph: userData.phone,
      em: userData.email,
      externalID: userData.externalID
    },
    fbc: userData.fbc,
    fbp: userData.fbp,
    clientData
  });

  return fetch(`/api/fb-event`, {
    method: 'POST',
    body: payload,
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
    },
  }).then(res => res.json()).catch(err => console.log(err));
}