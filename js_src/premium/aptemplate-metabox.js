import PostEditor from "../admin/components/PostEditor";
import PremiumPostEditor from "./components/PremiumPostEditor";


const { locale } = pgmb_localize_template_editor;

jQuery(document).ready(function($) {
    new PostEditor(false, 'pgmb_template_editor');
    new PremiumPostEditor(false, 'pgmb_template_editor', locale);
});

