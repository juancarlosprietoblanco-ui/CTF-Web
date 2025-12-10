// API

// import { BASE_URL, ENDPOINTS } from "./endpoints";

// const BASE_URL = "https://ctf-billing-dev.azurewebsites.net";

// export const ENDPOINTS = {
//   ContactForm: {
//     Contact: `/${BASE_URL}/Contact`,
//   },
// };

window.addEventListener("message", (event) => {
  //console.log("Received message from Paylands:", event.data);
  if (event.data.redirect) {
    //console.log("Redirecting to:", event.data.redirect);
    window.location.href = event.data.redirect;
  } else if (event.data.render) {
    //console.log("Rendering payment checkout:", event.data.render);
    // document.getElementById("paymentCheckoutRender").innerHTML =
    //   event.data.render;
    // document.getElementById("challengeForm").submit();
    document.getElementById("paymentCheckoutRender").innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.id = "payment-iframe";
    iframe.style.width = "500px";
    iframe.style.height = "600px";
    iframe.style.border = "none";
    document.getElementById("paymentCheckoutRender").appendChild(iframe);
    const iframeDocument =
      iframe.contentDocument || iframe.contentWindow.document;
    iframeDocument.open();
    iframeDocument.write(event.data.render);
    iframeDocument.close();
    console.log(event.data, "event.data");
    const form = iframeDocument.querySelector("form");
    if (form) form.submit();
  } else if (event.data.error) {
    document.getElementById("paymentCheckoutRender").innerHTML =
      event.data.error;
  }
});
