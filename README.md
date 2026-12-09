# Saniya Mehandi Artist website

A responsive, one-page website for Saniya's mehndi business. It includes eight portfolio slots (four bridal), services, an about section, and a customer booking form.

## Add your own design photos

The **Photo chunein** buttons show a temporary preview in your browser. That preview disappears when the page is refreshed. To make photos appear for everyone on the published website:

1. Put your mehndi-work photos in a folder named `photos` beside `index.html`.
2. Open `index.html` and find the eight gallery cards with photo chooser buttons.
3. Replace each decorative placeholder inside a `.photo-frame` with an image tag, for example:

   ```html
   <img src="photos/bridal-mehndi.jpg" alt="Saniya ki bridal mehndi design">
   ```

4. Copy the `photos` folder along with `index.html`, `styles.css`, and `script.js` whenever you publish or share the site.

Use photos of your mehndi work that you have permission to publish. Avoid adding private details or personal contact information to public photos.

## Set up booking

The booking form asks for the customer's name, design type, and optional event date. Submitting it opens WhatsApp with a pre-filled message to the business number configured in `script.js`. The customer reviews and sends the message from WhatsApp. The site does not store booking details.

## Open and publish

Open `index.html` in a browser to view the page. To share it publicly, upload `index.html`, `styles.css`, `script.js`, and the `photos` folder to a static website host, then connect a domain if wanted. The phone number appears as a public business contact. This website has no booking database or payment service.
