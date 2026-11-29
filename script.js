/* =========================================================
   OLIVER'S BARBEARIA
   JavaScript
   ========================================================= */


/* =========================================================
   1. DADOS EDITÁVEIS

   PREENCHA QUANDO O CLIENTE ENVIAR.
   ========================================================= */

const wifiName =
  "Oliver’s Barber";


const wifiPassword =
  "Barber5622";


const pixKey =
  "00020101021126950014BR.GOV.BCB.PIX2573pix-qr.mercadopago.com/instore/ol/v2/AM5E4PE1oVeRnnOFmUrLJ1xFhviEC8zhB5H65204000053039865802BR5918Oliver's Barbearia6009SAO PAULO62080504mpis63047272";


/* =========================================================
   2. ANIMAÇÕES DE ENTRADA
   ========================================================= */

const animatedElements = [

  document.querySelector(
    ".eyebrow"
  ),

  document.querySelector(
    ".brand-mark"
  ),

  document.querySelector(
    ".brand-copy"
  ),

  ...document.querySelectorAll(
    ".link-button"
  ),

  document.querySelector(
    ".address"
  ),

  document.querySelector(
    ".hours"
  ),

  document.querySelector(
    ".footer"
  )

].filter(Boolean);


/*
  Adiciona estado inicial.
*/

animatedElements.forEach(
  (element, index) => {

    element.classList.add(
      "reveal"
    );


    element.style.setProperty(
      "--reveal-delay",
      `${index * 65}ms`
    );

  }
);


/*
  Inicia animação depois
  da renderização da página.
*/

requestAnimationFrame(() => {

  requestAnimationFrame(() => {

    animatedElements.forEach(
      element => {

        element.classList.add(
          "is-visible"
        );

      }
    );

  });

});


/* =========================================================
   3. FUNÇÃO GENÉRICA DE CÓPIA
   ========================================================= */

async function copyText(text) {

  let copied =
    false;


  /*
    Clipboard API.
    Funciona em HTTPS e navegadores modernos.
  */

  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        text
      );

      copied =
        true;

    }

  } catch (error) {

    copied =
      false;

  }


  /*
    Fallback para Safari
    e navegadores mais antigos.
  */

  if (!copied) {

    const textarea =
      document.createElement(
        "textarea"
      );


    textarea.value =
      text;


    textarea.setAttribute(
      "readonly",
      ""
    );


    textarea.style.position =
      "fixed";

    textarea.style.top =
      "-9999px";

    textarea.style.left =
      "-9999px";

    textarea.style.opacity =
      "0";


    document.body.appendChild(
      textarea
    );


    textarea.focus();

    textarea.select();


    try {

      copied =
        document.execCommand(
          "copy"
        );

    } catch (error) {

      copied =
        false;

    }


    textarea.remove();

  }


  return copied;

}


/* =========================================================
   4. FUNÇÃO DE FEEDBACK
   ========================================================= */

const feedbackTimers =
  new Map();


function showFeedback(
  element,
  message
) {

  if (!element) {
    return;
  }


  /*
    Cancela timer anterior.
  */

  if (
    feedbackTimers.has(
      element
    )
  ) {

    clearTimeout(
      feedbackTimers.get(
        element
      )
    );

  }


  /*
    Atualiza a mensagem.
  */

  element.textContent =
    message;


  /*
    Mostra elemento.
  */

  element.hidden =
    false;


  requestAnimationFrame(() => {

    element.classList.add(
      "is-visible"
    );

  });


  /*
    Esconde depois de 2,4 segundos.
  */

  const timeout =
    setTimeout(() => {

      element.classList.remove(
        "is-visible"
      );


      setTimeout(() => {

        element.hidden =
          true;

      }, 200);

    }, 2400);


  feedbackTimers.set(
    element,
    timeout
  );

}


/* =========================================================
   5. WI-FI
   ========================================================= */

const copyWifiButton =
  document.getElementById(
    "copyWifiButton"
  );


const copyWifiFeedback =
  document.getElementById(
    "copyWifiFeedback"
  );


if (
  copyWifiButton &&
  copyWifiFeedback
) {

  copyWifiButton.addEventListener(
    "click",
    async () => {


      /*
        Evita copiar o placeholder
        caso você ainda não tenha
        preenchido a senha.
      */

      if (
        wifiPassword ===
        "SENHA_DO_WIFI"
      ) {

        showFeedback(
          copyWifiFeedback,
          "Senha do Wi-Fi ainda não cadastrada."
        );

        return;

      }


      const copied =
        await copyText(
          wifiPassword
        );


      if (copied) {

        /*
          Se o nome da rede estiver preenchido,
          mostra junto no feedback.
        */

        if (
          wifiName !==
          "NOME_DA_REDE"
        ) {

          showFeedback(
            copyWifiFeedback,
            `Senha copiada! Rede: ${wifiName}`
          );

        } else {

          showFeedback(
            copyWifiFeedback,
            "Senha do Wi-Fi copiada!"
          );

        }

      } else {

        showFeedback(
          copyWifiFeedback,
          "Não foi possível copiar."
        );

      }

    }
  );

}


/* =========================================================
   6. PIX
   ========================================================= */

const copyPixButton =
  document.getElementById(
    "copyPixButton"
  );


const copyPixFeedback =
  document.getElementById(
    "copyPixFeedback"
  );


if (
  copyPixButton &&
  copyPixFeedback
) {

  copyPixButton.addEventListener(
    "click",
    async () => {


      /*
        Evita copiar a palavra CHAVE_PIX
        antes de você preencher.
      */

      if (
        pixKey ===
        "CHAVE_PIX"
      ) {

        showFeedback(
          copyPixFeedback,
          "Chave Pix ainda não cadastrada."
        );

        return;

      }


      const copied =
        await copyText(
          pixKey
        );


      if (copied) {

        showFeedback(
          copyPixFeedback,
          "Chave Pix copiada!"
        );

      } else {

        showFeedback(
          copyPixFeedback,
          "Não foi possível copiar."
        );

      }

    }
  );

}
