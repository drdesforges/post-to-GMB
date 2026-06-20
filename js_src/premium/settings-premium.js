import "jquery";

import PremiumPostEditor from "./components/PremiumPostEditor";

import { POST_EDITOR_CALLBACK_PREFIX }  from "../admin/settings";

import LocalizedCronSelector from "./components/LocalizedCronSelector";
import * as $ from "jquery";
import AdminNotice from "../admin/components/AdminNotice";

const { locale, please_wait, copied, nonce } = mbp_localize_script;
// import * as $ from "jquery";

jQuery(document).ready(function($) {

     new PremiumPostEditor(false, POST_EDITOR_CALLBACK_PREFIX, locale);

     let cronSelector = new LocalizedCronSelector($('#pgmb-evergreen-schedule'), $('#pgmb-evergreen-schedule-value'), locale);
});

const productDebugButton = $('#pgmb-copy-product-debug');
productDebugButton.click(function(event){
     event.preventDefault();
     let oldText = $(this).html();
     productDebugButton.html(please_wait);
     productDebugButton.prop('disabled', true);
     const data = {
          'action': 'pgmb_get_product_debug_data',
          'nonce': nonce
     };
     $.post(ajaxurl, data, function(response) {

          productDebugButton.html(copied);
          setTimeout(() => {
               productDebugButton.prop('disabled', false);
               productDebugButton.html(oldText);
          }, 3000);

          //alert(response);
          copyToClipboard(response)
              .then(() => console.log('text copied !'))
              .catch(() => console.log('error'));
          // }else{
          //      AdminNotice(response.data.error, 'notice-error');
          //      return false;


     });
});

function copyToClipboard(textToCopy) {
     // navigator clipboard api needs a secure context (https)
     if (navigator.clipboard && window.isSecureContext) {
          // navigator clipboard api method'
          return navigator.clipboard.writeText(textToCopy);
     } else {
          // text area method
          let textArea = document.createElement("textarea");
          textArea.value = textToCopy;
          // make the textarea out of viewport
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          return new Promise((res, rej) => {
               // here the magic happens
               document.execCommand('copy') ? res() : rej();
               textArea.remove();
          });
     }
}