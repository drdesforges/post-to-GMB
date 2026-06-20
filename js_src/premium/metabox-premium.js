/* <fs_premium_only> */
//require('./metabox');

import { AJAX_CALLBACK_PREFIX} from "../admin/metabox";

import PremiumPostEditor from "./components/PremiumPostEditor";


jQuery(document).ready(function($) {

const { locale } = mbp_localize_script;


    new PremiumPostEditor(true, AJAX_CALLBACK_PREFIX, locale);



    $('#mbp_schedule').change(function () {
        let publishPostButton = $('#mbp-publish-post');

        if(publishPostButton.html() === mbp_localize_script.save_template){
            return; //Dont change the button text when were saving the template
        }

        if ($(this).is(":checked")) {
            publishPostButton.html(mbp_localize_script.schedule_post);
        } else {
            publishPostButton.html(mbp_localize_script.publish_button);
        }
    });
    if (localStorage.defaultCurrency) {
        $('#mbp_product_currency').val(localStorage.defaultCurrency);
    }

    $('#mbp_product_currency').change(function () {
        localStorage.defaultCurrency = $(this).val();
    });

    $('#event_reposts').focus(function () {
        $('#mbp_repost').attr('checked', true);
    });



});
/* </fs_premium_only> */
