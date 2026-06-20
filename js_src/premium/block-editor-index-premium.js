/**
 * @property pgmb_block_editor_data
 */

import EverGreenToggle from "./components/evergreen-toggle";
import {addFilter} from "@wordpress/hooks";
import {registerPlugin} from "@wordpress/plugins";
import {PluginPostStatusInfo} from "@wordpress/edit-post";
import ApTemplateSelector from "./components/ApTemplateSelector";
const { is_plan_pro, is_plan_agency, evergreen_enabled } = pgmb_block_editor_data;

const EverGreenPlugin = (props) => {
    return (
        <>
            { evergreen_enabled && (
                <PluginPostStatusInfo>
                    <EverGreenToggle />
                </PluginPostStatusInfo>
            )}
            <PluginPostStatusInfo>
                <ApTemplateSelector />
            </PluginPostStatusInfo>
        </>
    );
}


if((is_plan_pro || is_plan_agency)){
    registerPlugin('pgmb-evergreen-plugin', {
        render: EverGreenPlugin
    });
    addFilter('pgmb_pre_publish_panel', 'post-to-google-my-business/publish-panel', function(){
        return (<>{ evergreen_enabled && (<EverGreenToggle />) } <ApTemplateSelector /></>);
    });
}
