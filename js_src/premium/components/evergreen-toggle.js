import {dispatch, select, withDispatch, withSelect} from "@wordpress/data";

import {__} from "@wordpress/i18n";
import {ToggleControl} from "@wordpress/components";


let EverGreenStatus = () => {
    return select('core/editor').getEditedPostAttribute('meta')['_pgmb_is_evergreen'];
}

let UpdateEverGreenStatus = (value) => {
    dispatch('core/editor').editPost({meta: {_pgmb_is_evergreen: value}});

}

let EverGreenToggle = (props) => {
    return(
        <ToggleControl
            label={__("Add to evergreen content", "post-to-google-my-business")}
            checked={ props.is_evergreen }
            onChange={(value) => props.onEverGreenChange(value)}
        />
    )
}

EverGreenToggle = withSelect((select) => {
    return {
        is_evergreen: EverGreenStatus()
    }
})(EverGreenToggle);

EverGreenToggle = withDispatch((dispatch) => {
    return {
        onEverGreenChange: UpdateEverGreenStatus
    }
})(EverGreenToggle);

export default EverGreenToggle;
export { EverGreenStatus };
