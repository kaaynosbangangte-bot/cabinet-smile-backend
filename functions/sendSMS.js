// Cloud Function Firebase pour envoyer des SMS via Twilio
const functions = require('firebase-functions')
const twilio = require('twilio')

exports.sendSMS = functions.https.onRequest(async (req, res) => {
  // Activer CORS
  res.set('Access-Control-Allow-Origin', '*')
  
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  try {
    const { to, message, accountSid, authToken, from } = req.body

    // Validation des paramètres
    if (!to || !message || !accountSid || !authToken || !from) {
      res.status(400).json({
        success: false,
        error: 'Paramètres manquants'
      })
      return
    }

    // Initialiser le client Twilio
    const client = twilio(accountSid, authToken)

    // Envoyer le SMS
    const smsResponse = await client.messages.create({
      body: message,
      from: from,
      to: to
    })

    console.log('SMS envoyé:', smsResponse.sid)

    res.status(200).json({
      success: true,
      messageSid: smsResponse.sid,
      status: smsResponse.status
    })

  } catch (error) {
    console.error('Erreur envoi SMS:', error)
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})
