(function () {
  "use strict";

  var site = null;
  var boxSize = 6;
  var boxSlots = [];
  var activeCategory = "all";
  var savedMerchIds = new Set();
  var toastTimer = null;

  /* ==========================================================
     SAFE HELPERS & FORMATTING
     ========================================================== */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isNonEmptyString(val) {
    return typeof val === "string" && val.trim().length > 0;
  }

  function isNumericPrice(val) {
    return typeof val === "number" && isFinite(val) && val >= 0;
  }

  function formatMoney(amount) {
    return "$" + Number(amount).toFixed(2);
  }

  function getItemPriceDisplay(item) {
    if (item && isNumericPrice(item.price)) {
      return formatMoney(item.price);
    }
    if (item && isNonEmptyString(item.priceLabel)) {
      return item.priceLabel.trim();
    }
    return "Ask for Quote";
  }

  function getMerchPriceDisplay(item) {
    if (item && isNumericPrice(item.price)) {
      return formatMoney(item.price);
    }
    if (item && isNonEmptyString(item.priceLabel)) {
      return item.priceLabel.trim();
    }
    return "Coming Soon";
  }

  function getMenuItems() {
    return site && Array.isArray(site.menu) ? site.menu : [];
  }

  function getBoxEligibleItems() {
    return getMenuItems().filter(function (item) {
      return item && item.boxEligible !== false;
    });
  }

  function getCategories() {
    return site && Array.isArray(site.categories) ? site.categories : [];
  }

  function getMerchItems() {
    return site && Array.isArray(site.merch) ? site.merch : [];
  }

  function findMenuItemById(id) {
    var list = getMenuItems();
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function anyBoxItemHasNumericPrice() {
    var list = getBoxEligibleItems();
    for (var i = 0; i < list.length; i++) {
      if (isNumericPrice(list[i].price)) return true;
    }
    return false;
  }

  function getBrandName() {
    return (site && site.brand && site.brand.name) ? site.brand.name : "Ms. Peet's Treats";
  }

  function getBrandTagline() {
    return (site && site.brand && site.brand.tagline) ? site.brand.tagline : "made with love";
  }

  function getStickerSrc() {
    return (site && site.brand && site.brand.stickerSrc) ? site.brand.stickerSrc : "assets/sticker.png";
  }

  /* ==========================================================
     KAWAII CARTOON-POP SVG ILLUSTRATIONS
     ========================================================== */
  function getTreatSvg(iconKey) {
    switch (iconKey) {
      case "cupcake-vanilla":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#986DE8" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#FFF9EB" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 12.5 19 10 24 9.5 C29 10 34 12.5 34 19" fill="#FFF9EB" stroke="#000" stroke-width="2.6" stroke-linecap="round"/>' +
          '<rect x="17" y="14" width="5" height="2.4" rx="1.2" transform="rotate(-20 17 14)" fill="#FD5193" stroke="#000" stroke-width="0.9"/>' +
          '<rect x="26" y="13" width="5" height="2.4" rx="1.2" transform="rotate(22 26 13)" fill="#FFD84D" stroke="#000" stroke-width="0.9"/>' +
          '<circle cx="24" cy="18" r="1.5" fill="#986DE8"/>' +
          '<circle cx="19" cy="24" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24" r="1.6" fill="#000"/>' +
          '<path d="M22 25.5 q2 2 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-chocolate":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#FD5193" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#6B3B24" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 12.5 19 10 24 9.5 C29 10 34 12.5 34 19" fill="#6B3B24" stroke="#000" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M15 17 Q19 21 23 16 Q27 21 32 17" fill="none" stroke="#FFD84D" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="19" cy="24" r="1.7" fill="#FFFFFF"/>' +
          '<circle cx="29" cy="24" r="1.7" fill="#FFFFFF"/>' +
          '<circle cx="19.3" cy="24" r="0.8" fill="#000"/>' +
          '<circle cx="29.3" cy="24" r="0.8" fill="#000"/>' +
          '<path d="M22 25.8 q2 2 4 0" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-strawberry":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#986DE8" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#FF93BB" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 13 19 11 24 11 C29 11 34 13 34 19" fill="#FF93BB" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M24 5.5 C20 5.5 18.5 9.5 21.5 13 C23 14.5 25 14.5 26.5 13 C29.5 9.5 28 5.5 24 5.5 Z" fill="#E51300" stroke="#000" stroke-width="2.1"/>' +
          '<path d="M21 6.5 L24 4.5 L27 6.5" fill="none" stroke="#45A000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="19" cy="24" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24" r="1.6" fill="#000"/>' +
          '<path d="M22 25.5 q2 2 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-caramel":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#D1BAFF" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#FCE1A6" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 12.5 19 10.5 24 10.5 C29 10.5 34 12.5 34 19" fill="#FCE1A6" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M13 19 Q16 23 19 18 Q22 24 25 18 Q28 23 31 18 Q34 22 36 19" fill="none" stroke="#C97828" stroke-width="2.8" stroke-linecap="round"/>' +
          '<rect x="20.5" y="6.5" width="7" height="5.5" rx="1.6" transform="rotate(-8 24 9)" fill="#D98A32" stroke="#000" stroke-width="2"/>' +
          '<circle cx="19" cy="24.5" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24.5" r="1.6" fill="#000"/>' +
          '<path d="M22 26 q2 1.8 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-pumpkin":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#6A3C94" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#F48C36" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 12.5 19 10.5 24 10.5 C29 10.5 34 12.5 34 19" fill="#F48C36" stroke="#000" stroke-width="2.6"/>' +
          '<circle cx="24" cy="9.5" r="3.6" fill="#FFFFFF" stroke="#000" stroke-width="2"/>' +
          '<path d="M24 6 C24 4 26 3 27.5 3" fill="none" stroke="#45A000" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="17" cy="17" r="1.1" fill="#7B341E"/>' +
          '<circle cx="31" cy="17" r="1.1" fill="#7B341E"/>' +
          '<circle cx="19" cy="24" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24" r="1.6" fill="#000"/>' +
          '<path d="M22 25.6 q2 1.9 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-apple-pie":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#FF93BB" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#F6DFC2" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 13 19 11 24 11 C29 11 34 13 34 19" fill="#F6DFC2" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M18 12 A7 7 0 0 1 30 12 Z" fill="#E51300" stroke="#000" stroke-width="2.1"/>' +
          '<circle cx="17" cy="18" r="2.1" fill="#C97828" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="24" cy="16" r="2.2" fill="#D9944A" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="31" cy="18" r="2.1" fill="#B5651D" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="19" cy="24.5" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24.5" r="1.6" fill="#000"/>' +
          '<path d="M22 26 q2 1.8 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-jam-filled":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#FD5193" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="27" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="27" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#FFE6F0" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 12.5 19 10.5 24 10.5 C29 10.5 34 12.5 34 19" fill="#FFE6F0" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M24 16 C21 13.5 19 11 21 9.5 C22.5 8.5 24 10 24 10 C24 10 25.5 8.5 27 9.5 C29 11 27 13.5 24 16 Z" fill="#E51300" stroke="#000" stroke-width="1.8"/>' +
          '<circle cx="19" cy="24" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24" r="1.6" fill="#000"/>' +
          '<path d="M22 25.6 q2 1.9 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cupcake-monthly":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 27 L36 27 L33 42 L15 42 Z" fill="#6A3C94" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<circle cx="19" cy="34" r="1.6" fill="#FFD84D"/>' +
          '<circle cx="24" cy="38" r="1.6" fill="#FF93BB"/>' +
          '<circle cx="29" cy="34" r="1.6" fill="#FFFFFF"/>' +
          '<path d="M9 27 C9 19 16 17 24 17 C32 17 39 19 39 27 C39 30 35 31 24 31 C13 31 9 30 9 27 Z" fill="#D1BAFF" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 13 19 11 24 11 C29 11 34 13 34 19" fill="#FF93BB" stroke="#000" stroke-width="2.6"/>' +
          '<polygon points="24,4 26,8.2 30.6,8.7 27.2,11.7 28.1,16 24,13.8 19.9,16 20.8,11.7 17.4,8.7 22,8.2" fill="#FFD84D" stroke="#000" stroke-width="1.9" stroke-linejoin="round"/>' +
          '<circle cx="19" cy="24.5" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="24.5" r="1.6" fill="#000"/>' +
          '<path d="M22 26 q2 1.8 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cookie-choc-chip":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="18" fill="#EAB676" stroke="#000" stroke-width="2.8"/>' +
          '<circle cx="15.5" cy="17" r="2.8" fill="#4E2A1A" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="31" cy="16" r="2.5" fill="#4E2A1A" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="16" cy="31" r="2.3" fill="#4E2A1A" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="32.5" cy="30" r="2.7" fill="#4E2A1A" stroke="#000" stroke-width="1.4"/>' +
          '<circle cx="24" cy="34" r="2.1" fill="#4E2A1A" stroke="#000" stroke-width="1.3"/>' +
          '<circle cx="19.5" cy="23.5" r="1.7" fill="#000"/>' +
          '<circle cx="28.5" cy="23.5" r="1.7" fill="#000"/>' +
          '<path d="M21.5 26 q2.5 2.4 5 0" fill="none" stroke="#000" stroke-width="1.9" stroke-linecap="round"/>' +
          '</svg>';

      case "cookie-double-choc":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="18" fill="#5B3222" stroke="#000" stroke-width="2.8"/>' +
          '<circle cx="15" cy="17" r="2.7" fill="#2E160D" stroke="#000" stroke-width="1.3"/>' +
          '<circle cx="31.5" cy="16.5" r="2.5" fill="#2E160D" stroke="#000" stroke-width="1.3"/>' +
          '<circle cx="16.5" cy="31.5" r="2.4" fill="#2E160D" stroke="#000" stroke-width="1.3"/>' +
          '<circle cx="32" cy="30.5" r="2.6" fill="#2E160D" stroke="#000" stroke-width="1.3"/>' +
          '<circle cx="24" cy="13" r="2.1" fill="#8B543B"/>' +
          '<circle cx="19.5" cy="23.5" r="1.9" fill="#FFFFFF"/>' +
          '<circle cx="28.5" cy="23.5" r="1.9" fill="#FFFFFF"/>' +
          '<circle cx="19.8" cy="23.5" r="0.9" fill="#000"/>' +
          '<circle cx="28.8" cy="23.5" r="0.9" fill="#000"/>' +
          '<path d="M21.5 26.5 q2.5 2.2 5 0" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cookie-sugar":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="18" fill="#F7D99C" stroke="#000" stroke-width="2.8"/>' +
          '<path d="M11 22 C11 14 17 10 24 10 C31 10 37 14 37 22 C37 31 31 37 24 37 C17 37 11 31 11 22 Z" fill="#FF93BB" stroke="#000" stroke-width="2.2"/>' +
          '<rect x="16" y="14" width="4.5" height="2" rx="1" transform="rotate(-25 16 14)" fill="#FFD84D" stroke="#000" stroke-width="0.8"/>' +
          '<rect x="27" y="14" width="4.5" height="2" rx="1" transform="rotate(28 27 14)" fill="#FFFFFF" stroke="#000" stroke-width="0.8"/>' +
          '<rect x="22" y="31" width="4.5" height="2" rx="1" transform="rotate(-12 22 31)" fill="#986DE8" stroke="#000" stroke-width="0.8"/>' +
          '<circle cx="19.5" cy="22.5" r="1.6" fill="#000"/>' +
          '<circle cx="28.5" cy="22.5" r="1.6" fill="#000"/>' +
          '<path d="M21.5 25 q2.5 2.2 5 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cookie-macadamia":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="18" fill="#EFC683" stroke="#000" stroke-width="2.8"/>' +
          '<ellipse cx="15.5" cy="17.5" rx="3.4" ry="2.4" transform="rotate(-25 15.5 17.5)" fill="#FFF6DC" stroke="#000" stroke-width="1.5"/>' +
          '<ellipse cx="32" cy="17" rx="3.2" ry="2.3" transform="rotate(20 32 17)" fill="#FFF6DC" stroke="#000" stroke-width="1.5"/>' +
          '<ellipse cx="17" cy="31.5" rx="3.2" ry="2.2" transform="rotate(15 17 31.5)" fill="#FFF6DC" stroke="#000" stroke-width="1.5"/>' +
          '<ellipse cx="31.5" cy="31" rx="3.3" ry="2.3" transform="rotate(-18 31.5 31)" fill="#FFF6DC" stroke="#000" stroke-width="1.5"/>' +
          '<circle cx="24" cy="13" r="1.9" fill="#FFFFFF" stroke="#000" stroke-width="1.2"/>' +
          '<circle cx="19.5" cy="23.5" r="1.6" fill="#000"/>' +
          '<circle cx="28.5" cy="23.5" r="1.6" fill="#000"/>' +
          '<path d="M21.5 26 q2.5 2.2 5 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      case "cookie-snickerdoodle":
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="18" fill="#E5B278" stroke="#000" stroke-width="2.8"/>' +
          '<path d="M13 18 Q24 10 34 18" fill="none" stroke="#9B4F22" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M14 31 Q24 38 34 31" fill="none" stroke="#9B4F22" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="16" cy="14" r="1.3" fill="#FFFFFF"/>' +
          '<circle cx="32" cy="14" r="1.3" fill="#FFFFFF"/>' +
          '<circle cx="14" cy="26" r="1.2" fill="#FFFFFF"/>' +
          '<circle cx="34" cy="26" r="1.2" fill="#FFFFFF"/>' +
          '<circle cx="19.5" cy="22.5" r="1.6" fill="#000"/>' +
          '<circle cx="28.5" cy="22.5" r="1.6" fill="#000"/>' +
          '<path d="M21.5 25 q2.5 2.2 5 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';

      default:
        return '<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">' +
          '<path d="M12 26 L36 26 L33 42 L15 42 Z" fill="#986DE8" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<line x1="20" y1="26" x2="21" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<line x1="28" y1="26" x2="27" y2="42" stroke="#000" stroke-width="1.9"/>' +
          '<path d="M9 26 C9 19 16 17 24 17 C32 17 39 19 39 26 C39 29 35 30 24 30 C13 30 9 29 9 26 Z" fill="#FF93BB" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M14 19 C14 13 19 11 24 11 C29 11 34 13 34 19" fill="#FF93BB" stroke="#000" stroke-width="2.6"/>' +
          '<circle cx="24" cy="10" r="4.3" fill="#E51300" stroke="#000" stroke-width="2.2"/>' +
          '<path d="M24 5.7 C24 3 26 2 28 2" fill="none" stroke="#45A000" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="19" cy="23" r="1.6" fill="#000"/>' +
          '<circle cx="29" cy="23" r="1.6" fill="#000"/>' +
          '<path d="M22 24.5 q2 2 4 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>' +
          '</svg>';
    }
  }

  function getCategoryIconKey(categoryId) {
    if (categoryId === "daily-cupcakes") return "cupcake-strawberry";
    if (categoryId === "seasonal-monthly") return "cupcake-monthly";
    if (categoryId === "cookies") return "cookie-choc-chip";
    return "cupcake-vanilla";
  }

  function getEmptySlotSvg() {
    return '<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true" style="opacity:0.42;">' +
      '<path d="M13 27 L35 27 L32 41 L16 41 Z" fill="none" stroke="#6A3C94" stroke-width="2.5" stroke-dasharray="4 3" stroke-linejoin="round"/>' +
      '<path d="M11 27 C11 19 17 14 24 14 C31 14 37 19 37 27" fill="none" stroke="#6A3C94" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<circle cx="24" cy="10" r="3.5" fill="none" stroke="#FD5193" stroke-width="2.2"/>' +
      '</svg>';
  }

  function getPerkIconSvg(index) {
    var icons = [
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="#E51300" stroke="#000" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="14" r="6"></circle><path d="M12 8c0-3 2-5 5-5" fill="none" stroke="#45A000" stroke-width="2.6" stroke-linecap="round"></path></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FD5193" stroke="#000" stroke-width="2.2" aria-hidden="true"><path d="M12 21s-7-4.5-9-9.2C1.6 8.3 4 5 7.4 5c2 0 3.5 1.1 4.6 2.5C13.1 6.1 14.6 5 16.6 5 20 5 22.4 8.3 21 11.8 19 16.5 12 21 12 21z"></path></svg>',
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD84D" stroke="#000" stroke-width="2.2" aria-hidden="true"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.2 5.8 21 7.5 14 2 9.5 9 9"></polygon></svg>'
    ];
    return icons[index % icons.length];
  }

  function getCategoryTheme(cat, idx) {
    if (cat && isNonEmptyString(cat.accent)) {
      var a = cat.accent.trim().toLowerCase();
      if (a.indexOf("theme-") === 0) return a;
      if (a === "pink") return "theme-pink";
      if (a === "purple" || a === "lilac" || a === "lavender") return "theme-lilac";
      if (a === "gold" || a === "lemon") return "theme-lemon";
      if (a === "mint" || a === "green") return "theme-mint";
    }
    var themes = ["theme-pink", "theme-lilac", "theme-lemon", "theme-mint"];
    return themes[idx % themes.length];
  }

  function getBadgeClass(item, index) {
    var status = item && item.status ? String(item.status).toLowerCase() : "";
    if (status === "seasonal") return "status-badge status-seasonal";
    if (status === "monthly") return "status-badge status-monthly";
    if (status === "perfecting" || status === "in-progress") return "status-badge status-perfecting";
    var classes = ["badge-berry", "badge-purple", "badge-cherry", "badge-lemon", "badge-lilac"];
    return classes[index % classes.length];
  }

  /* ==========================================================
     UI FEEDBACK: TOAST, CONFETTI, PILL BUMP & CLIPBOARD
     ========================================================== */
  function showToast(message) {
    var el = document.getElementById("pop-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2800);
  }

  function launchConfetti() {
    var layer = document.getElementById("confetti-layer");
    if (!layer) return;
    layer.innerHTML = "";
    var colors = ["#FD5193", "#FF93BB", "#986DE8", "#E51300", "#FFD84D", "#45A000", "#FFFFFF"];
    for (var i = 0; i < 28; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.round(Math.random() * 94 + 3) + "%";
      piece.style.top = Math.round(Math.random() * 18) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.25).toFixed(2) + "s";
      layer.appendChild(piece);
    }
    setTimeout(function () {
      if (layer) layer.innerHTML = "";
    }, 1600);
  }

  function bumpHeaderBoxPills() {
    var targets = [document.getElementById("header-box-btn")];
    var mobileCount = document.getElementById("mobile-box-count");
    if (mobileCount && mobileCount.parentElement) {
      targets.push(mobileCount.parentElement);
    }
    targets.forEach(function (el) {
      if (!el) return;
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    });
  }

  function copyTextToClipboard(text, onSuccess, onFail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (onSuccess) onSuccess();
      }).catch(function () {
        fallbackCopyText(text, onSuccess, onFail);
      });
    } else {
      fallbackCopyText(text, onSuccess, onFail);
    }
  }

  function fallbackCopyText(text, onSuccess, onFail) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) {
        if (onSuccess) onSuccess();
      } else if (onFail) {
        onFail();
      }
    } catch (err) {
      if (onFail) onFail();
    }
  }

  /* ==========================================================
     RENDER HERO, SPRINKLES, STORY, VISIT & FOOTER
     ========================================================== */
  function renderSprinkles() {
    var field = document.getElementById("sprinkle-field");
    if (!field || field.children.length > 0) return;
    var specs = [
      "pill s1", "pill s2", "pill s3", "dot s4",
      "pill s5", "pill s6", "pill s7", "dot s8",
      "pill s9", "dot s10", "pill s11", "pill s12"
    ];
    field.innerHTML = specs.map(function (cls) {
      return '<span class="sprinkle ' + cls + '"></span>';
    }).join("");
  }

  function renderHeroAndBrand() {
    var brand = (site && site.brand) || {};
    var name = getBrandName();
    var tagline = getBrandTagline();

    var eyebrowEl = document.getElementById("hero-eyebrow");
    if (eyebrowEl && isNonEmptyString(brand.eyebrow)) {
      if (eyebrowEl.querySelector(".cherry-dot")) {
        eyebrowEl.innerHTML = '<span class="cherry-dot" aria-hidden="true"></span><span>' + esc(brand.eyebrow) + "</span>";
      } else {
        eyebrowEl.textContent = brand.eyebrow;
      }
    }

    var headlineEl = document.getElementById("hero-headline");
    if (headlineEl && (brand.heroHeadlineLead || brand.heroHeadlineAccent || brand.heroHeadlineTail)) {
      var parts = [];
      if (isNonEmptyString(brand.heroHeadlineLead)) {
        parts.push(esc(brand.heroHeadlineLead.trim()));
      }
      if (isNonEmptyString(brand.heroHeadlineAccent)) {
        parts.push('<span class="pop-pink">' + esc(brand.heroHeadlineAccent.trim()) + "</span>");
      }
      if (isNonEmptyString(brand.heroHeadlineTail)) {
        parts.push('<span class="pop-purple">' + esc(brand.heroHeadlineTail.trim()) + "</span>");
      }
      if (parts.length) {
        headlineEl.innerHTML = parts.join(" ");
      }
    }

    var copyEl = document.getElementById("hero-copy");
    if (copyEl && isNonEmptyString(brand.heroCopy)) {
      copyEl.textContent = brand.heroCopy;
    }

    var badgesEl = document.getElementById("hero-badges");
    if (badgesEl && Array.isArray(brand.heroBadges) && brand.heroBadges.length) {
      badgesEl.innerHTML = brand.heroBadges.map(function (label, idx) {
        return '<span class="perk-chip">' + getPerkIconSvg(idx) + "<span>" + esc(label) + "</span></span>";
      }).join("");
    }

    var logoImg = document.getElementById("hero-logo-img");
    if (logoImg && isNonEmptyString(brand.logoSrc)) {
      logoImg.src = brand.logoSrc;
      logoImg.alt = name + " smiling pink cupcake mascot logo";
    }

    var stickerImg = document.getElementById("hero-sticker-img");
    if (stickerImg && isNonEmptyString(brand.stickerSrc)) {
      stickerImg.src = brand.stickerSrc;
      stickerImg.alt = name + " " + tagline + " circular sticker badge";
    }

    var mascotTagEl = document.getElementById("mascot-tag") || document.querySelector(".mascot-corner-burst");
    if (mascotTagEl && isNonEmptyString(brand.mascotTag)) {
      mascotTagEl.textContent = brand.mascotTag;
    }

    var boxSubtitleEl = document.getElementById("box-subtitle");
    if (boxSubtitleEl && site && site.boxBuilder && isNonEmptyString(site.boxBuilder.subtitle)) {
      boxSubtitleEl.textContent = site.boxBuilder.subtitle;
    }

    var footerNoteEl = document.getElementById("footer-note");
    if (footerNoteEl && isNonEmptyString(brand.footerNote)) {
      footerNoteEl.textContent = brand.footerNote;
    }

    var footerYearEl = document.getElementById("footer-year");
    if (footerYearEl) {
      footerYearEl.textContent = String(new Date().getFullYear());
    }
  }

  function renderStory() {
    var story = (site && site.story) || {};

    var badgesEl = document.getElementById("story-badges");
    if (badgesEl && Array.isArray(story.badges) && story.badges.length) {
      badgesEl.innerHTML = story.badges.map(function (badge, idx) {
        var pinkClass = idx % 2 === 0 ? " pink" : "";
        return '<span class="story-mini-badge' + pinkClass + '">' + esc(badge) + "</span>";
      }).join("");
    }

    var storyEyebrowEl = document.querySelector("#story .section-sticker");
    if (storyEyebrowEl && isNonEmptyString(story.eyebrow)) {
      storyEyebrowEl.textContent = story.eyebrow;
    }

    var headEl = document.getElementById("story-headline");
    if (headEl && isNonEmptyString(story.headline)) {
      headEl.textContent = story.headline;
    }

    var parasEl = document.getElementById("story-paragraphs");
    if (parasEl && Array.isArray(story.paragraphs) && story.paragraphs.length) {
      parasEl.innerHTML = story.paragraphs.map(function (text) {
        return "<p>" + esc(text) + "</p>";
      }).join("");
    }

    var signoffEl = document.getElementById("story-signoff");
    if (signoffEl && isNonEmptyString(story.signoff)) {
      signoffEl.innerHTML = '<span aria-hidden="true">&#9829;</span><span>' + esc(story.signoff) + "</span>";
    }

    var craftListEl = document.getElementById("craft-list");
    if (craftListEl && Array.isArray(story.craftNotes) && story.craftNotes.length) {
      craftListEl.innerHTML = story.craftNotes.map(function (note) {
        return '<div class="craft-card">' +
          '<h3 class="craft-card-label craft-label">' + esc(note.label) + "</h3>" +
          '<p class="craft-card-detail craft-detail">' + esc(note.detail) + "</p>" +
          "</div>";
      }).join("");
    }

    var allergenEl = document.getElementById("allergen-notice");
    if (allergenEl && isNonEmptyString(story.allergenNotice)) {
      allergenEl.textContent = story.allergenNotice;
    }
  }

  function renderVisitAndContact() {
    var visit = (site && site.visit) || {};

    var hoursTitleEl = document.querySelector(".hours-card h3");
    if (hoursTitleEl && isNonEmptyString(visit.hoursTitle)) {
      hoursTitleEl.textContent = visit.hoursTitle;
    }

    var contactTitleEl = document.querySelector(".contact-card h3");
    if (contactTitleEl && isNonEmptyString(visit.contactTitle)) {
      contactTitleEl.textContent = visit.contactTitle;
    }

    var hoursStatusEl = document.getElementById("hours-status");
    if (hoursStatusEl && isNonEmptyString(visit.hoursStatus)) {
      hoursStatusEl.textContent = visit.hoursStatus;
    }

    var hoursListEl = document.getElementById("hours-list");
    if (hoursListEl && Array.isArray(visit.hours) && visit.hours.length) {
      hoursListEl.innerHTML = visit.hours.map(function (row) {
        var dayLabel = row.day || row.days || "";
        var timeLabel = row.time || "";
        return '<div class="hours-row">' +
          '<span class="hours-days">' + esc(dayLabel) + "</span>" +
          '<span class="hours-time">' + esc(timeLabel) + "</span>" +
          "</div>";
      }).join("");
    }

    var contactIntroEl = document.getElementById("contact-intro");
    if (contactIntroEl && isNonEmptyString(visit.contactIntro)) {
      contactIntroEl.textContent = visit.contactIntro;
    }

    var contactCardsEl = document.getElementById("contact-cards");
    if (contactCardsEl) {
      var rows = [];
      if (isNonEmptyString(visit.location)) {
        rows.push({
          label: "Location & Pickup",
          valueHtml: esc(visit.location),
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6A3C94" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
        });
      }
      if (isNonEmptyString(visit.phone)) {
        var telHref = "tel:" + visit.phone.replace(/[^0-9+]/g, "");
        rows.push({
          label: "Call or Text",
          valueHtml: '<a class="contact-link" href="' + esc(telHref) + '">' + esc(visit.phone) + "</a>",
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E51300" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
        });
      }
      if (isNonEmptyString(visit.email)) {
        var trimmedEmail = visit.email.trim();
        rows.push({
          label: "Email Orders",
          valueHtml: '<a class="contact-link" href="mailto:' + esc(trimmedEmail) + '">' + esc(trimmedEmail) + "</a>",
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FD5193" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="3"/><path d="m22 7-10 6L2 7"/></svg>'
        });
      }
      if (isNonEmptyString(visit.instagram)) {
        var igHtml = isNonEmptyString(visit.instagramUrl)
          ? '<a class="contact-link" href="' + esc(visit.instagramUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(visit.instagram) + "</a>"
          : esc(visit.instagram);
        rows.push({
          label: "Instagram",
          valueHtml: igHtml,
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6A3C94" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#6A3C94"/></svg>'
        });
      }
      if (isNonEmptyString(visit.orderFormUrl)) {
        rows.push({
          label: "Online Order Link",
          valueHtml: '<a class="contact-link" href="' + esc(visit.orderFormUrl) + '" target="_blank" rel="noopener noreferrer">Open Order Form</a>',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#45A000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
        });
      }

      if (rows.length > 0) {
        contactCardsEl.innerHTML = rows.map(function (r) {
          return '<div class="contact-row">' +
            '<span class="contact-icon" aria-hidden="true">' + r.icon + "</span>" +
            '<div class="contact-meta">' +
              '<span class="contact-label">' + esc(r.label) + "</span>" +
              '<span class="contact-value">' + r.valueHtml + "</span>" +
            "</div>" +
          "</div>";
        }).join("");
      } else {
        contactCardsEl.innerHTML =
          '<div class="contact-empty-card">' +
            "<h4>Direct Order Inquiries</h4>" +
            "<p>Build your 6-pack box above and use the order inquiry form below to prepare a ready-to-share custom treat request for Ms. Peet.</p>" +
          "</div>";
      }
    }

    /* Hide email inquiry button by default until visit.email is configured */
    var emailBtn = document.getElementById("btn-email-inquiry");
    if (emailBtn && !isNonEmptyString(visit.email)) {
      emailBtn.hidden = true;
      emailBtn.style.display = "none";
    }
  }

  /* ==========================================================
     6-PACK BOX BUILDER STATE, PRICING & RENDERING
     ========================================================== */
  function getBoxCountsMap() {
    var counts = {};
    boxSlots.forEach(function (item) {
      counts[item.id] = (counts[item.id] || 0) + 1;
    });
    return counts;
  }

  function computeBoxPricing() {
    var bb = (site && site.boxBuilder) || {};
    var numericCount = 0;
    var quoteCount = 0;
    var subtotal = 0;

    boxSlots.forEach(function (item) {
      if (isNumericPrice(item.price)) {
        numericCount += 1;
        subtotal += item.price;
      } else {
        quoteCount += 1;
      }
    });

    var isFull = boxSlots.length === boxSize;
    var hasBundlePrice = isNumericPrice(bb.bundlePrice) && bb.bundlePrice > 0;
    var bundleLabel = isNonEmptyString(bb.bundleLabel) ? bb.bundleLabel.trim() : "Bundle Quote";

    if (boxSlots.length === 0) {
      if (anyBoxItemHasNumericPrice()) {
        return {
          mode: "priced",
          pillText: "Est. $0.00",
          ticketNote: "Tap any treat below or click Surprise Me to fill your " + boxSize + "-pack box!"
        };
      }
      return {
        mode: "quote",
        pillText: "Custom Quote",
        ticketNote: "Tap any treat below or click Surprise Me to build your custom " + boxSize + "-pack box."
      };
    }

    if (numericCount > 0 && quoteCount === 0) {
      if (isFull && hasBundlePrice) {
        var savings = subtotal - bb.bundlePrice;
        var savingsNote = savings > 0.005 ? " (Save " + formatMoney(savings) + " off a-la-carte " + formatMoney(subtotal) + ")" : "";
        return {
          mode: "bundle",
          pillText: "Box " + formatMoney(bb.bundlePrice),
          ticketNote: "Full " + boxSize + "-Pack Box packed! " + bundleLabel + ": " + formatMoney(bb.bundlePrice) + savingsNote + "."
        };
      }
      return {
        mode: "priced",
        pillText: "Est. " + formatMoney(subtotal),
        ticketNote: boxSlots.length + " of " + boxSize + " treats packed. Estimated total: " + formatMoney(subtotal) + "."
      };
    }

    if (numericCount > 0 && quoteCount > 0) {
      return {
        mode: "mixed",
        pillText: "Est. " + formatMoney(subtotal) + " + Quote",
        ticketNote: boxSlots.length + " of " + boxSize + " treats packed. Priced items: " + formatMoney(subtotal) + ", plus Custom Quote for seasonal or special flavors."
      };
    }

    /* Launch mode: all packed items have null price */
    if (isFull) {
      return {
        mode: "quote",
        pillText: "Bundle Quote",
        ticketNote: "Full " + boxSize + "-Pack Box ready! Pricing: Bundle Quote (" + bundleLabel + "). Copy your list or send it straight to the order form below."
      };
    }
    return {
      mode: "quote",
      pillText: "Custom Quote",
      ticketNote: boxSlots.length + " of " + boxSize + " treats picked. Pricing: Custom Quote. Pack " + (boxSize - boxSlots.length) + " more or send your list to the form below."
    };
  }

  function setBoxFeedback(message, isWarn) {
    var el = document.getElementById("box-feedback");
    if (!el) return;
    el.textContent = message || "";
    el.classList.toggle("warn", Boolean(isWarn));
  }

  function addToBox(item) {
    if (!item) return;
    if (item.boxEligible === false) {
      setBoxFeedback(item.name + " is available as a custom inquiry below.", false);
      showToast(item.name + " is available as a custom inquiry below.");
      return;
    }

    if (boxSlots.length >= boxSize) {
      setBoxFeedback("Your " + boxSize + "-pack box is full! Click any filled slot to swap a flavor.", true);
      showToast("Your " + boxSize + "-pack box is full! Click any filled slot to swap a flavor.");
      return;
    }

    boxSlots.push(item);
    bumpHeaderBoxPills();

    if (boxSlots.length === boxSize) {
      launchConfetti();
      setBoxFeedback("Woohoo! All " + boxSize + " slots are packed and ready to review!", false);
      showToast(boxSize + "-pack box complete! Click Review My " + boxSize + "-Pack to view your ticket.");
    } else {
      var remaining = boxSize - boxSlots.length;
      setBoxFeedback("Added " + item.name + "! " + remaining + " slot" + (remaining === 1 ? "" : "s") + " left.", false);
      showToast("Added " + item.name + " (" + boxSlots.length + "/" + boxSize + ", " + remaining + " left)");
    }

    renderBoxWidget();
    syncMenuCardBadges();
  }

  function removeFromBox(index) {
    if (index < 0 || index >= boxSlots.length) return;
    var removed = boxSlots.splice(index, 1)[0];
    setBoxFeedback("Removed " + removed.name + " from your box.", false);
    showToast("Removed " + removed.name + " from your box.");
    renderBoxWidget();
    syncMenuCardBadges();
  }

  function clearBox() {
    boxSlots = [];
    var ticket = document.getElementById("box-ticket");
    if (ticket) {
      ticket.classList.remove("open");
      ticket.hidden = true;
    }
    setBoxFeedback("Fresh empty candy box ready for new flavors!", false);
    showToast("Fresh empty candy box ready for new flavors!");
    renderBoxWidget();
    syncMenuCardBadges();
  }

  function surpriseFillBox() {
    var pool = getBoxEligibleItems();
    if (!pool.length) return;

    if (boxSlots.length >= boxSize) {
      boxSlots = [];
    }

    /* Group by category to create a fun mix across cupcakes and cookies */
    var byCat = {};
    var catKeys = [];
    pool.forEach(function (item) {
      var cid = item.categoryId || "treats";
      if (!byCat[cid]) {
        byCat[cid] = [];
        catKeys.push(cid);
      }
      byCat[cid].push(item);
    });

    /* Shuffle each bucket and category order */
    function shuffleCopy(arr) {
      var copy = arr.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    catKeys = shuffleCopy(catKeys);
    catKeys.forEach(function (cid) {
      byCat[cid] = shuffleCopy(byCat[cid]);
    });

    var pointer = {};
    var catIdx = 0;
    while (boxSlots.length < boxSize) {
      var key = catKeys[catIdx % catKeys.length];
      var bucket = byCat[key];
      var p = pointer[key] || 0;
      if (p >= bucket.length) {
        bucket = shuffleCopy(bucket);
        byCat[key] = bucket;
        p = 0;
      }
      boxSlots.push(bucket[p]);
      pointer[key] = p + 1;
      catIdx += 1;
    }

    bumpHeaderBoxPills();
    launchConfetti();
    setBoxFeedback("Sweet surprise packed! Click any slot to swap a flavor.", false);
    showToast("Surprise " + boxSize + "-Pack packed across cupcakes and cookies!");
    renderBoxWidget();
    syncMenuCardBadges();
  }

  function renderQuickChips() {
    var container = document.getElementById("box-quick-chips");
    if (!container) return;
    var eligible = getBoxEligibleItems();
    if (!eligible.length) {
      container.innerHTML = "";
      return;
    }

    var bb = (site && site.boxBuilder) || {};
    var picks = [];
    if (Array.isArray(bb.quickAddIds) && bb.quickAddIds.length) {
      bb.quickAddIds.forEach(function (id) {
        var found = findMenuItemById(id);
        if (found && found.boxEligible !== false) {
          picks.push(found);
        }
      });
    }
    if (!picks.length) {
      picks = eligible.slice(0, 6);
    }

    var html = '<span class="quick-picks-label">Quick Add:</span>';
    picks.forEach(function (item) {
      html += '<button class="quick-pick-chip" type="button" data-quick-add="' + esc(item.id) + '">' +
        '<span>+ ' + esc(item.name) + "</span>" +
      "</button>";
    });
    container.innerHTML = html;
  }

  function renderBoxWidget() {
    var slotsGrid = document.getElementById("box-slots");
    if (slotsGrid) {
      var html = "";
      for (var i = 0; i < boxSize; i++) {
        var item = boxSlots[i];
        if (item) {
          var catSlug = esc(item.categoryId || "treats");
          html += '<div class="box-slot filled cat-' + catSlug + '" data-remove-index="' + i + '" title="Click to remove ' + esc(item.name) + '">' +
            '<button class="slot-remove-btn" type="button" data-remove-index="' + i + '" aria-label="Remove ' + esc(item.name) + ' from slot ' + (i + 1) + '">&times;</button>' +
            '<div class="slot-icon">' + getTreatSvg(item.iconKey) + "</div>" +
            '<span class="slot-name">' + esc(item.name) + "</span>" +
            '<span class="slot-price">' + esc(getItemPriceDisplay(item)) + "</span>" +
          "</div>";
        } else {
          html += '<div class="box-slot empty">' +
            '<span class="slot-num">Slot ' + (i + 1) + "</span>" +
            getEmptySlotSvg() +
            '<span class="slot-empty-hint">Pick a treat!</span>' +
          "</div>";
        }
      }
      slotsGrid.innerHTML = html;
    }

    /* Counters, progress bar, total pill & header counts */
    var uniqueFlavorIds = new Set(boxSlots.map(function (x) { return x.id; }));
    var flavorCount = uniqueFlavorIds.size;
    var pricing = computeBoxPricing();
    var shortCount = boxSlots.length + "/" + boxSize;

    var packedPill = document.getElementById("box-packed-pill");
    var flavorsPill = document.getElementById("box-flavors-pill");
    var totalPill = document.getElementById("box-total-pill");
    var headerCount = document.getElementById("header-box-count");
    var mobileCount = document.getElementById("mobile-box-count");
    var progressFill = document.getElementById("box-progress-fill");
    var reviewBtn = document.getElementById("btn-review-box");

    if (packedPill) packedPill.textContent = boxSlots.length + " / " + boxSize + " Packed";
    if (flavorsPill) flavorsPill.textContent = flavorCount + (flavorCount === 1 ? " Flavor" : " Flavors");
    if (totalPill) totalPill.textContent = pricing.pillText;
    if (headerCount) headerCount.textContent = shortCount;
    if (mobileCount) mobileCount.textContent = shortCount;

    if (progressFill) {
      var pct = Math.min(100, (boxSlots.length / boxSize) * 100);
      progressFill.style.width = pct + "%";
      progressFill.classList.toggle("empty", boxSlots.length === 0);
      progressFill.classList.toggle("full", boxSlots.length === boxSize);
      if (progressFill.parentElement && progressFill.parentElement.getAttribute("role") === "progressbar") {
        progressFill.parentElement.setAttribute("aria-valuenow", String(boxSlots.length));
        progressFill.parentElement.setAttribute("aria-valuemax", String(boxSize));
      }
    }

    if (reviewBtn) {
      if (boxSlots.length === boxSize) {
        reviewBtn.textContent = "Box Full! Review My " + boxSize + "-Pack";
        reviewBtn.classList.remove("btn-berry");
        reviewBtn.classList.add("btn-green");
      } else {
        reviewBtn.textContent = "Review My " + boxSize + "-Pack";
        reviewBtn.classList.remove("btn-green");
        reviewBtn.classList.add("btn-berry");
      }
    }

    var ticket = document.getElementById("box-ticket");
    if (ticket && ticket.classList.contains("open") && !ticket.hidden) {
      renderBoxTicket();
    }
  }

  function getGroupedBoxEntries() {
    var grouped = {};
    var order = [];
    boxSlots.forEach(function (item) {
      if (!grouped[item.id]) {
        grouped[item.id] = { item: item, qty: 0 };
        order.push(item.id);
      }
      grouped[item.id].qty += 1;
    });
    return order.map(function (id) { return grouped[id]; });
  }

  function renderBoxTicket() {
    var listEl = document.getElementById("box-ticket-list");
    var noteEl = document.getElementById("box-ticket-note");
    if (!listEl || !noteEl) return;

    var pricing = computeBoxPricing();

    if (boxSlots.length === 0) {
      listEl.innerHTML = "<li><span>Your candy box is empty right now.</span><span>0/" + boxSize + "</span></li>";
      noteEl.textContent = pricing.ticketNote;
      return;
    }

    var entries = getGroupedBoxEntries();
    listEl.innerHTML = entries.map(function (entry) {
      var rightText = isNumericPrice(entry.item.price)
        ? formatMoney(entry.item.price * entry.qty) + " (" + formatMoney(entry.item.price) + " ea)"
        : getItemPriceDisplay(entry.item);
      return "<li><span>" + entry.qty + "x " + esc(entry.item.name) + "</span><span>" + esc(rightText) + "</span></li>";
    }).join("");

    noteEl.textContent = pricing.ticketNote;
  }

  function getBoxPlainTextList() {
    var entries = getGroupedBoxEntries();
    if (!entries.length) return "";
    return entries.map(function (entry) {
      return entry.qty + "x " + entry.item.name;
    }).join(", ");
  }

  function getSavedMerchNames() {
    var names = [];
    getMerchItems().forEach(function (item) {
      if (savedMerchIds.has(item.id)) {
        names.push(item.name);
      }
    });
    return names;
  }

  function buildImportNotesText() {
    var lines = [];
    var boxSummary = getBoxPlainTextList();
    if (boxSummary) {
      lines.push("My " + boxSize + "-Pack Box (" + boxSlots.length + "/" + boxSize + "): " + boxSummary);
    }
    var swagNames = getSavedMerchNames();
    if (swagNames.length) {
      lines.push("Saved Swag Interest: " + swagNames.join(", "));
    }
    return lines.join("\n");
  }

  /* ==========================================================
     MENU TABS, CARDS & LIVE IN-BOX BADGE SYNC
     ========================================================== */
  function renderMenuTabs() {
    var container = document.getElementById("menu-tabs");
    if (!container) return;

    var cats = getCategories();
    var allItems = getMenuItems();

    var html = '<button class="filter-pill' + (activeCategory === "all" ? " active" : "") + '" type="button" role="tab" aria-selected="' + (activeCategory === "all") + '" data-filter="all">' +
      '<span>All Treats</span><span class="filter-count">' + allItems.length + "</span></button>";

    cats.forEach(function (cat) {
      var count = allItems.filter(function (i) { return i.categoryId === cat.id; }).length;
      var isActive = activeCategory === cat.id;
      html += '<button class="filter-pill' + (isActive ? " active" : "") + '" type="button" role="tab" aria-selected="' + isActive + '" data-filter="' + esc(cat.id) + '">' +
        "<span>" + esc(cat.name) + '</span><span class="filter-count">' + count + "</span></button>";
    });

    container.innerHTML = html;
  }

  function renderMenuGrid() {
    var container = document.getElementById("menu-grid");
    if (!container) return;

    var cats = getCategories();
    var allItems = getMenuItems();
    var countsMap = getBoxCountsMap();

    var visibleCats = activeCategory === "all"
      ? cats
      : cats.filter(function (c) { return c.id === activeCategory; });

    var badgeIdx = 0;
    var html = visibleCats.map(function (cat, idx) {
      var items = allItems.filter(function (item) { return item.categoryId === cat.id; });
      if (!items.length) return "";

      var fullCatIdx = cats.indexOf(cat);
      var themeClass = getCategoryTheme(cat, fullCatIdx >= 0 ? fullCatIdx : idx);

      var cardsHtml = items.map(function (item) {
        var countInBox = countsMap[item.id] || 0;
        var badgeHtml = isNonEmptyString(item.badge)
          ? '<span class="treat-sticker-tag ' + getBadgeClass(item, badgeIdx++) + '">' + esc(item.badge) + "</span>"
          : "";

        var highlightsHtml = (Array.isArray(item.highlights) && item.highlights.length)
          ? '<div class="treat-highlights">' + item.highlights.map(function (h) {
              return '<span class="treat-highlight-chip">' + esc(h) + "</span>";
            }).join("") + "</div>"
          : "";

        var inBoxPill = countInBox > 0
          ? '<span class="in-box-badge">In Box: ' + countInBox + "</span>"
          : "";

        var footerActionHtml = item.boxEligible !== false
          ? '<button class="add-box-btn" type="button" data-add-item="' + esc(item.id) + '">' +
              (countInBox > 0 ? "+ Add Another" : "+ Add to " + boxSize + "-Pack") +
            "</button>" + inBoxPill
          : '<a class="add-box-btn" href="#visit">Request in Inquiry Form</a>';

        return '<article class="treat-card' + (countInBox > 0 ? " in-box" : "") + '" data-item-id="' + esc(item.id) + '">' +
          '<div class="treat-card-top">' +
            '<div class="treat-doodle">' + getTreatSvg(item.iconKey) + "</div>" +
            '<div class="treat-badges">' + badgeHtml + "</div>" +
          "</div>" +
          '<div class="treat-title-row">' +
            '<h4 class="treat-name">' + esc(item.name) + "</h4>" +
            '<span class="treat-price-pill price-pill">' + esc(getItemPriceDisplay(item)) + "</span>" +
          "</div>" +
          '<p class="treat-desc">' + esc(item.description) + "</p>" +
          highlightsHtml +
          '<div class="treat-card-footer">' + footerActionHtml + "</div>" +
        "</article>";
      }).join("");

      return '<div class="menu-category-block ' + themeClass + '">' +
        '<div class="category-ribbon">' +
          '<div class="category-ribbon-left">' +
            '<div class="category-icon-badge">' + getTreatSvg(getCategoryIconKey(cat.id)) + "</div>" +
            "<div>" +
              "<h3>" + esc(cat.name) + "</h3>" +
              (isNonEmptyString(cat.ribbon) ? "<p>" + esc(cat.ribbon) + "</p>" : "") +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="menu-cards-grid">' + cardsHtml + "</div>" +
      "</div>";
    }).join("");

    container.innerHTML = html;
  }

  function syncMenuCardBadges() {
    var countsMap = getBoxCountsMap();
    var container = document.getElementById("menu-grid");
    if (!container) return;

    container.querySelectorAll(".treat-card[data-item-id]").forEach(function (card) {
      var id = card.getAttribute("data-item-id");
      var count = countsMap[id] || 0;
      card.classList.toggle("in-box", count > 0);

      var btn = card.querySelector("[data-add-item]");
      if (btn) {
        btn.textContent = count > 0 ? "+ Add Another" : "+ Add to " + boxSize + "-Pack";
      }

      var badge = card.querySelector(".in-box-badge");
      if (count > 0) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "in-box-badge";
          var footer = card.querySelector(".treat-card-footer");
          if (footer) footer.appendChild(badge);
        }
        badge.textContent = "In Box: " + count;
      } else if (badge) {
        badge.remove();
      }
    });
  }

  /* ==========================================================
     SWAG SHOP WISHLIST & CARDS
     ========================================================== */
  function updateMerchSavedPill() {
    var pill = document.getElementById("merch-saved-pill");
    if (!pill) return;
    var count = savedMerchIds.size;
    pill.textContent = count === 0
      ? "0 Saved to Wish List"
      : count + (count === 1 ? " Swag Item Saved" : " Swag Items Saved");
    pill.classList.toggle("has-saved", count > 0);
  }

  function renderMerch() {
    var grid = document.getElementById("merch-grid");
    if (!grid) return;

    var list = getMerchItems();
    var fallbackSticker = getStickerSrc();

    grid.innerHTML = list.map(function (item, idx) {
      var isSaved = savedMerchIds.has(item.id);
      var isCap = Boolean(item.isCap);
      var tagText = isNonEmptyString(item.badge) ? item.badge : ("SWAG #0" + (idx + 1));

      return '<article class="merch-card">' +
        '<div class="merch-header-bar">' +
          '<span class="merch-serial">' + esc(tagText) + "</span>" +
          '<span class="merch-price-tag price-pill">' + esc(getMerchPriceDisplay(item)) + "</span>" +
        "</div>" +
        '<div class="merch-photo-frame' + (isCap ? " is-cap" : "") + '">' +
          '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" data-fallback="' + esc(fallbackSticker) + '">' +
        "</div>" +
        '<h3 class="merch-name">' + esc(item.name) + "</h3>" +
        '<p class="merch-desc">' + esc(item.description) + "</p>" +
        '<button class="merch-wish-btn' + (isSaved ? " saved" : "") + '" type="button" data-wish-id="' + esc(item.id) + '" aria-pressed="' + isSaved + '">' +
          (isSaved ? "&#9829; Saved to Swag Wish List!" : "&#9825; Love This Swag") +
        "</button>" +
      "</article>";
    }).join("");

    grid.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        var fb = img.getAttribute("data-fallback");
        if (fb && img.getAttribute("src") !== fb) {
          img.setAttribute("src", fb);
          if (img.parentElement) img.parentElement.classList.remove("is-cap");
        }
      });
    });

    updateMerchSavedPill();
  }

  /* ==========================================================
     ORDER INQUIRY FORM & IMPORT HELPERS
     ========================================================== */
  function populateWishesFromSelections(shouldScroll) {
    var importText = buildImportNotesText();
    var wishesInput = document.getElementById("party-wishes");
    if (!importText) {
      showToast("Pack a treat in your " + boxSize + "-Pack Box or save a Swag item first!");
      return false;
    }

    if (wishesInput) {
      wishesInput.value = importText;
    }

    if (shouldScroll) {
      var visitSection = document.getElementById("visit") || document.getElementById("inquiry-form");
      if (visitSection && visitSection.scrollIntoView) {
        visitSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (wishesInput) {
      setTimeout(function () {
        wishesInput.focus();
      }, shouldScroll ? 380 : 0);
    }

    showToast("Imported your sweet picks into the order inquiry form!");
    return true;
  }

  function buildOrderInquirySummary(name, contact, dateVal, wishes) {
    var lines = [
      getBrandName() + " Order Inquiry",
      "Name: " + name
    ];
    if (contact) lines.push("Contact: " + contact);
    if (dateVal) lines.push("Requested Date: " + dateVal);

    var boxSummary = getBoxPlainTextList();
    if (boxSummary && wishes.indexOf(boxSummary) === -1) {
      lines.push(boxSize + "-Pack Box (" + boxSlots.length + "/" + boxSize + "): " + boxSummary);
    }

    var swagNames = getSavedMerchNames();
    if (swagNames.length && wishes.indexOf(swagNames[0]) === -1) {
      lines.push("Saved Swag Interest: " + swagNames.join(", "));
    }

    lines.push("Order Notes:");
    lines.push(wishes);
    return lines.join("\n");
  }

  /* ==========================================================
     EVENT WIRING
     ========================================================== */
  function bindEvents() {
    /* Mobile menu drawer */
    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    var drawerCloseBtn = document.getElementById("mobile-drawer-close");

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("open");
      drawer.hidden = true;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var isOpen = !drawer.classList.contains("open");
        drawer.classList.toggle("open", isOpen);
        drawer.hidden = !isOpen;
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      drawer.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          closeDrawer();
        }
      });
    }

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener("click", closeDrawer);
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });

    /* Box slots: clicking any filled slot or its remove button removes that slot */
    var slotsGrid = document.getElementById("box-slots");
    if (slotsGrid) {
      slotsGrid.addEventListener("click", function (e) {
        var target = e.target.closest("[data-remove-index]");
        if (!target) return;
        var idx = parseInt(target.getAttribute("data-remove-index"), 10);
        if (!isNaN(idx)) removeFromBox(idx);
      });
    }

    /* Quick add chips */
    var quickChips = document.getElementById("box-quick-chips");
    if (quickChips) {
      quickChips.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-quick-add]");
        if (!btn) return;
        var item = findMenuItemById(btn.getAttribute("data-quick-add"));
        if (item) addToBox(item);
      });
    }

    /* Box controls: Surprise Me, Clear Box, Review My 6-Pack */
    var surpriseBtn = document.getElementById("btn-surprise");
    if (surpriseBtn) surpriseBtn.addEventListener("click", surpriseFillBox);

    var clearBtn = document.getElementById("btn-clear-box");
    if (clearBtn) clearBtn.addEventListener("click", clearBox);

    var reviewBtn = document.getElementById("btn-review-box");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", function () {
        var ticket = document.getElementById("box-ticket");
        if (!ticket) return;
        renderBoxTicket();
        ticket.hidden = false;
        ticket.classList.add("open");
        if (boxSlots.length > 0) {
          launchConfetti();
        }
      });
    }

    /* Copy Box List */
    var copyBoxBtn = document.getElementById("btn-copy-box");
    if (copyBoxBtn) {
      copyBoxBtn.addEventListener("click", function () {
        var summary = getBoxPlainTextList();
        if (!summary) {
          showToast("Add at least one treat before copying your box list!");
          return;
        }
        var pricing = computeBoxPricing();
        var text = getBrandName() + " " + boxSize + "-Pack Box (" + boxSlots.length + "/" + boxSize + "): " + summary + " (" + pricing.pillText + ")";
        copyTextToClipboard(
          text,
          function () {
            copyBoxBtn.textContent = "Copied!";
            showToast("Box list copied to clipboard!");
            setTimeout(function () {
              copyBoxBtn.textContent = "Copy Box List";
            }, 1800);
          },
          function () {
            showToast("Box ready: " + summary);
          }
        );
      });
    }

    /* Send Box to Inquiry Form */
    var sendBoxBtn = document.getElementById("btn-send-box-to-form");
    if (sendBoxBtn) {
      sendBoxBtn.addEventListener("click", function () {
        populateWishesFromSelections(true);
      });
    }

    /* Menu tabs */
    var menuTabs = document.getElementById("menu-tabs");
    if (menuTabs) {
      menuTabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-filter") || "all";
        renderMenuTabs();
        renderMenuGrid();
      });
    }

    /* Menu Add-to-Box buttons */
    var menuGrid = document.getElementById("menu-grid");
    if (menuGrid) {
      menuGrid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-add-item]");
        if (!btn) return;
        var item = findMenuItemById(btn.getAttribute("data-add-item"));
        if (item) addToBox(item);
      });
    }

    /* Swag Shop wishlist save toggles */
    var merchGrid = document.getElementById("merch-grid");
    if (merchGrid) {
      merchGrid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-wish-id]");
        if (!btn) return;
        var id = btn.getAttribute("data-wish-id");
        if (savedMerchIds.has(id)) {
          savedMerchIds.delete(id);
          showToast("Removed from Swag Wish List.");
        } else {
          savedMerchIds.add(id);
          showToast("Saved to your Swag Wish List!");
        }
        renderMerch();
      });
    }

    /* Inquiry form: Import My 6-Pack */
    var importBtn = document.getElementById("btn-import-box");
    if (importBtn) {
      importBtn.addEventListener("click", function () {
        populateWishesFromSelections(false);
      });
    }

    /* Inquiry form: Submit & generate ready-to-share summary */
    var inquiryForm = document.getElementById("inquiry-form");
    var lastInquirySummary = "";

    if (inquiryForm) {
      inquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var nameInput = document.getElementById("party-name");
        var contactInput = document.getElementById("party-contact");
        var dateInput = document.getElementById("party-date");
        var wishesInput = document.getElementById("party-wishes");

        var name = nameInput ? nameInput.value.trim() : "";
        var contact = contactInput ? contactInput.value.trim() : "";
        var dateVal = dateInput ? dateInput.value.trim() : "";
        var wishes = wishesInput ? wishesInput.value.trim() : "";

        if (!name) {
          showToast("Please add your name so Ms. Peet knows who to reply to!");
          if (nameInput) nameInput.focus();
          return;
        }
        if (!wishes) {
          showToast("Please add your treat flavors or order note first!");
          if (wishesInput) wishesInput.focus();
          return;
        }

        lastInquirySummary = buildOrderInquirySummary(name, contact, dateVal, wishes);

        var summaryEl = document.getElementById("inquiry-summary-text");
        if (summaryEl) {
          if (summaryEl.tagName === "TEXTAREA" || summaryEl.tagName === "INPUT") {
            summaryEl.value = lastInquirySummary;
          } else {
            summaryEl.textContent = lastInquirySummary;
          }
        }

        var resultBox = document.getElementById("inquiry-result");
        if (resultBox) {
          resultBox.hidden = false;
          resultBox.classList.add("show");
          resultBox.classList.add("open");
        }

        var visit = (site && site.visit) || {};
        var emailBtn = document.getElementById("btn-email-inquiry");
        if (emailBtn) {
          if (isNonEmptyString(visit.email)) {
            var subject = getBrandName() + " Order Inquiry from " + name;
            emailBtn.setAttribute(
              "href",
              "mailto:" + visit.email.trim() +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(lastInquirySummary)
            );
            emailBtn.hidden = false;
            emailBtn.style.display = "";
          } else {
            emailBtn.hidden = true;
            emailBtn.style.display = "none";
          }
        }

        showToast("Order inquiry ready to copy and share!");
      });
    }

    var copyInquiryBtn = document.getElementById("btn-copy-inquiry");
    if (copyInquiryBtn) {
      copyInquiryBtn.addEventListener("click", function () {
        var summaryEl = document.getElementById("inquiry-summary-text");
        var textToCopy = lastInquirySummary || (summaryEl ? (summaryEl.value || summaryEl.textContent || "").trim() : "");
        if (!textToCopy) {
          showToast("Fill out the order form above first!");
          return;
        }
        copyTextToClipboard(
          textToCopy,
          function () {
            copyInquiryBtn.textContent = "Copied!";
            showToast("Order inquiry copied! Ready to paste in text, DM, or email.");
            setTimeout(function () {
              copyInquiryBtn.textContent = "Copy Inquiry";
            }, 1800);
          },
          function () {
            showToast("Select and copy your order summary above.");
          }
        );
      });
    }
  }

  /* ==========================================================
     BOOTSTRAP
     ========================================================== */
  function init() {
    if (!window.MS_PEETS_SITE || typeof window.MS_PEETS_SITE !== "object") {
      console.warn("MS_PEETS_SITE data not found; check js/site-data.js.");
      return;
    }

    site = window.MS_PEETS_SITE;
    boxSize = (site.boxBuilder && typeof site.boxBuilder.size === "number" && site.boxBuilder.size > 0)
      ? Math.floor(site.boxBuilder.size)
      : 6;

    renderSprinkles();
    renderHeroAndBrand();
    renderQuickChips();
    renderBoxWidget();
    renderMenuTabs();
    renderMenuGrid();
    renderMerch();
    renderStory();
    renderVisitAndContact();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
