import "../../vendor/jqCron/jqCron";
import "../../vendor/jqCron/jqCron.ar";
import "../../vendor/jqCron/jqCron.bg";
import "../../vendor/jqCron/jqCron.cn";
import "../../vendor/jqCron/jqCron.de";
import "../../vendor/jqCron/jqCron.en";
import "../../vendor/jqCron/jqCron.es";
import "../../vendor/jqCron/jqCron.fa";
import "../../vendor/jqCron/jqCron.fr";
import "../../vendor/jqCron/jqCron.it";
import "../../vendor/jqCron/jqCron.ja";
import "../../vendor/jqCron/jqCron.ko";
import "../../vendor/jqCron/jqCron.nl";
import "../../vendor/jqCron/jqCron.pl";
import "../../vendor/jqCron/jqCron.pt-br";
import "../../vendor/jqCron/jqCron.ru";
import "../../vendor/jqCron/jqCron.tr";
import "../../vendor/jqCron/jqCron.vi";
import "../../vendor/jqCron/jqCron.css";
import { _x } from "@wordpress/i18n";


const LocalizedCronSelector = function(selector, value_container, locale){
    this.WpLocalizedStrings = function(){
        if(typeof _x !== "function"){ //Fallback for pre WordPress 5.0
            return 'en';
        }
        // schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required
        jqCronDefaultSettings.texts.wptranslated = {
            empty: _x('every', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_minutes: _x('every', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_time_hours: _x('every hour', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_time_minutes: _x('every minute', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_day_of_week: _x('every day of the week', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_day_of_month: _x('every day of the month', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            empty_month: _x('every month', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_minute: _x('minute', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_hour: _x('hour', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_day: _x('day', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_week: _x('week', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_month: _x('month', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            name_year: _x('year', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_period: _x('Every <b />', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_mins: _x(' at <b /> minute(s) past the hour', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_time: _x(' at <b />:<b />', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_dow: _x(' on <b />', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_month: _x(' of <b />', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            text_dom: _x(' on <b />', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            error1: _x('The tag %s is not supported !', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            error2: _x('Bad number of elements', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            error3: _x('The jquery_element should be set into jqCron settings', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            error4: _x('Unrecognized expression', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            weekdays: [
                _x('monday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('tuesday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('wednesday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('thursday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('friday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('saturday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('sunday', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            ],
            months: [
                _x('january', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('february', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('march', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('april', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('may', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('june', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('july', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('august', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('september', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('october', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('november', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
                _x('december', 'schedule selector - ar, bg, cn, de, en, es, fa, fr, it, ja, ko, nl, pl, pt-br, ru, tr, vi already included, translation not required', 'post-to-google-my-business'),
            ]
        };
        return 'wptranslated';
    }

    this.convertWordPressTojqCronLocale = function(){
        if(!jqCronDefaultSettings.texts){
            return 'en';
        }
        locale = locale.toLowerCase();
        locale = locale.replace('-', '_');

        if(locale in jqCronDefaultSettings.texts){

            return locale;
        }

        locale = locale.split('_')[0];
        if(locale in jqCronDefaultSettings.texts){
            return locale;
        }

        return this.WpLocalizedStrings();
    }

    const cronDefaultValue = '0 12 * * 1';
    return selector.jqCron({
        enabled_minute: false,
        enabled_hour: false,
        enabled_day: true,
        multiple_mins: false,
        multiple_dom: true,
        multiple_time_hours: false,
        multiple_time_minutes: false,
        default_period: 'week',
        multiple_dow: true,
        default_value: cronDefaultValue,
        bind_to: value_container,
        lang: this.convertWordPressTojqCronLocale(),
        bind_method: {
            set: function ($element, value) {
                $element.val(value);
            }
        }
    }).jqCronGetInstance();
};

export default LocalizedCronSelector;