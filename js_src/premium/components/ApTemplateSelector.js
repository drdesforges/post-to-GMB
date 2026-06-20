import { SelectControl } from "@wordpress/components";
import { dispatch, select, withDispatch, withSelect } from "@wordpress/data";
import {__} from "@wordpress/i18n";

const { default_template } = pgmb_block_editor_data;

let CurrentAPTemplate = () => {
    const saved_meta = select('core/editor').getEditedPostAttribute('meta')['_pgmb_ap_template_id'];
    return saved_meta || default_template || null;
}

let UpdateAPTemplate = (value) => {
    dispatch('core/editor').editPost({ meta: { _pgmb_ap_template_id: value}});

}



let ApTemplateSelector = (props) => {
    const options = [];
    if(props.templates){
        options.push({ value: 0, label: __('Default auto-post template', 'post-to-google-my-business')});
        props.templates.forEach((template) => {
           options.push({ value:template.id, label:template.title.rendered }) ;
        });
    }else{
        options.push({ value: null, label: __('Loading templates...', 'post-to-google-my-business')});
    }
    return(
      <SelectControl
        label={__('Auto-post template', 'post-to-google-my-business')}
        value={props.current_template}
        options={ options }
        onChange={(value) => props.onTemplateChange(value)}
      />
    );
}

ApTemplateSelector = withSelect((select ) => {
    return {
        templates: select('core').getEntityRecords('postType', 'pgmb_templates'),
        current_template: CurrentAPTemplate(),
    }
})(ApTemplateSelector);

ApTemplateSelector = withDispatch((dispatch) => {
    return {
        onTemplateChange: UpdateAPTemplate
    }
})(ApTemplateSelector);

export default ApTemplateSelector;
