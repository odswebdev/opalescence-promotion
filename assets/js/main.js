$(function () {
  const $form = $("#lead-form");
  const $name = $("#name");
  const $phone = $("#phone");
  const $nameError = $("#name-error");
  const $phoneError = $("#phone-error");
  const $success = $(".form-success");

  // Оставляем только кириллические/латинские буквы, пробелы и дефис.
  function sanitizeName(raw) {
    return raw
      .replace(/[^a-zA-Zа-яА-ЯёЁ\s-]/g, "")
      .replace(/^\s+/, "")
      .replace(/\s{2,}/g, " ")
      .replace(/-{2,}/g, "-");
  }

  // Форматируем российский номер телефона по маске "+7 ___ ___-__-__".
  const phoneMaskPlaceholder = "+7 ___ ___-__-__";
  const phoneDefaultPlaceholder = $phone.attr("placeholder") || "Контактный телефон";

  function formatPhone(raw) {
    let digits = raw.replace(/\D/g, "");
<<<<<<< HEAD
    if (digits.startsWith("7")) {
      digits = digits.slice(1);
    } else if (digits.length === 11 && digits.startsWith("8")) {
      digits = digits.slice(1);
    }
=======
    // Поле уже содержит префикс +7 при наборе. Для вставки полного
    // 11-значного номера также удаляем код страны, но не цифру 10-значного.
    const hasExplicitCountryCode = /^\s*\+7(?:\D|$)/.test(raw);
    if (hasExplicitCountryCode && digits.startsWith("7")) {
      digits = digits.slice(1);
    }
    // В поле уже мог быть префикс +7, а вставка могла добавить ещё
    // полный код страны. Нормализуем оставшийся 11-значный номер отдельно.
>>>>>>> c13f968 (clean styles)
    if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 10);

    let formatted = "+7 ";
    if (digits.length > 0) formatted += digits.slice(0, 3);
    if (digits.length > 3) formatted += ` ${digits.slice(3, 6)}`;
    if (digits.length > 6) formatted += `-${digits.slice(6, 8)}`;
    if (digits.length > 8) formatted += `-${digits.slice(8, 10)}`;
    return formatted;
  }

  function showError($input, $error, message) {
    $input.removeClass("is-invalid");
    // Перезапускаем анимацию при повторной отправке с ошибкой.
    void $input[0].offsetWidth;
    $input.addClass("is-invalid").attr("aria-invalid", "true");
    $error.text(message).removeAttr("hidden");
  }

  function clearError($input, $error) {
    $input.removeClass("is-invalid").removeAttr("aria-invalid");
    $error.text("").attr("hidden", true);
  }

  $name.on("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    if (!/[a-zA-Zа-яА-ЯёЁ\s-]/.test(event.key)) {
      event.preventDefault();
    }
  });

  $name.on("input", function () {
    const cleaned = sanitizeName(this.value);
    if (this.value !== cleaned) {
      this.value = cleaned;
    }
    clearError($name, $nameError);
  });

  $phone.on("focus", function () {
    this.placeholder = phoneMaskPlaceholder;
    if (!this.value.trim()) {
      this.value = "+7 ";
    }
  });

  $phone.on("blur", function () {
    const subscriberDigits = this.value.replace(/\D/g, "").replace(/^7/, "");
    if (!subscriberDigits.length) {
      this.value = "";
      this.placeholder = phoneDefaultPlaceholder;
    }
  });

  $phone.on("input", function () {
    this.value = formatPhone(this.value);
    clearError($phone, $phoneError);
  });

  $form.on("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;
    const nameValue = sanitizeName($name.val()).trim().replace(/^-+|-+$/g, "");
    $name.val(nameValue);

    const nameLetters = nameValue.replace(/[\s-]/g, "");
    if (!nameValue.length) {
      showError($name, $nameError, "Укажите имя и фамилию");
      firstInvalid = $name;
    } else if (nameLetters.length < 2) {
      showError($name, $nameError, "Введите не менее 2 букв");
      firstInvalid = $name;
    } else {
      clearError($name, $nameError);
    }

    const phoneDigits = $phone.val().replace(/\D/g, "");
    if (phoneDigits.length <= 1) {
      showError($phone, $phoneError, "Укажите контактный телефон");
      if (!firstInvalid) firstInvalid = $phone;
    } else if (phoneDigits.length < 11) {
      showError($phone, $phoneError, "Введите номер телефона полностью");
      if (!firstInvalid) firstInvalid = $phone;
    } else if (!/^7[3-9]\d{9}$/.test(phoneDigits)) {
      showError($phone, $phoneError, "Введите корректный номер телефона");
      if (!firstInvalid) firstInvalid = $phone;
    } else {
      clearError($phone, $phoneError);
    }

    if (firstInvalid) {
      firstInvalid.trigger("focus");
      return;
    }

    $form.attr("hidden", true);
    $success.removeAttr("hidden");
  });
});

// Оставляем оба портрета видимыми и меняем их порядок стрелками.
(function initDoctorSlider() {
  const $track = $(".doctor-slider__track");
  const $previous = $(".doctor-slider__arrow--prev");
  const $next = $(".doctor-slider__arrow--next");

  if (!$track.length) return;

  function swapSlides(direction) {
    const $slides = $track.children(".doctor-slider__slide");
    if ($slides.length < 2) return;

    if (direction > 0) {
      $track.append($slides.first());
    } else {
      $track.prepend($slides.last());
    }
  }

  $previous.on("click", function () {
    swapSlides(-1);
  });
  $next.on("click", function () {
    swapSlides(1);
  });
})();
