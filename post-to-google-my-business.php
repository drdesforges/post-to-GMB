<?php

/*
	Plugin Name: Post to Google My Business (Premium)
	Plugin URI: https://tycoonmedia.net
	Description: Automatically create a post on Google My Business when creating a new WordPress post
	Author: Koen Reus
	Version: 3.0.20
	Author URI: https://koenreus.com
	Text Domain: post-to-google-my-business
	@fs_premium_only /src/Premium/, /js/premium/, /js_src/premium/, webpack-premium.config.js
*/
if ( version_compare( PHP_VERSION, '7.0', '<' ) ) {
    exit( sprintf( 'Post to Google My Business requires PHP 7.0 or higher. Your WordPress site is using PHP %s.', PHP_VERSION ) );
}
global  $wp_version ;
if ( version_compare( $wp_version, '4.9.0', '<' ) ) {
    exit( sprintf( 'Post to Google My Business requires WordPress 4.9.0 or higher. Your WordPress version is %s.', $wp_version ) );
}

if ( function_exists( 'mbp_fs' ) ) {
    // Create a helper function for easy SDK access.
    mbp_fs()->set_basename( true, __FILE__ );
} else {
    if ( !function_exists( 'mbp_fs' ) ) {
        function mbp_fs()
        {
            global  $mbp_fs ;
            
            if ( !isset( $mbp_fs ) ) {
				
				class mbpFsNull {
					public function is__premium_only() {
						return true;
					}
					public function is_plan_or_trial__premium_only() {
						return true;
					}
					public function can_use_premium_code() {
						return true;
					}
					public function _get_license() {
						return ['id' => 'id'];
					}
					public function get_upgrade_url() {
						return '';
					}

					public function is_plan_or_trial() {
						return true;
					}

					public function is_in_trial_promotion() {
						return false;
					}

					public function get_plan_name() {
						return 'business';
					}

					public function is_plan() {
						return true;
					}

					public function is_free_plan() {
						return false;
					}

					public function add_filter( $tag, $function_to_add, $priority = 10, $accepted_args = 1 ) {
						add_filter( $tag, $function_to_add, $priority, $accepted_args );
					}

					public function add_action( $tag, $function_to_add, $priority = 10, $accepted_args = 1 ) {
						add_action( $tag, $function_to_add, $priority, $accepted_args );
					}
				}
				
                // Activate multisite network integration.
                if ( !defined( 'WP_FS__PRODUCT_1828_MULTISITE' ) ) {
                    define( 'WP_FS__PRODUCT_1828_MULTISITE', true );
                }
                // Include Freemius SDK.
                require_once dirname( __FILE__ ) . '/freemius/start.php';
                $mbp_fs = new mbpFsNull();
            }
            
            return $mbp_fs;
        }
    
    }
    require_once __DIR__ . '/vendor/autoload.php';
    //wp_insert_site is new in WordPress 5.1.0, wpmu_new_blog deprecated
    
    if ( function_exists( 'wp_initialize_site' ) ) {
        add_action( 'wp_initialize_site', [ '\\PGMB\\Plugin', 'insert_site' ] );
    } else {
        add_action( 'wpmu_new_blog', [ '\\PGMB\\Plugin', 'insert_site' ] );
    }
    
    register_activation_hook( __FILE__, [ '\\PGMB\\Plugin', 'activate' ] );
    register_deactivation_hook( __FILE__, [ '\\PGMB\\Plugin', 'deactivate' ] );
    mbp_fs()->add_action( 'after_uninstall', [ '\\PGMB\\Plugin', 'uninstall' ] );
    mbp_fs()->add_action( 'after_premium_version_activation', [ '\\PGMB\\Plugin', 'premium_version_activation' ] );
    mbp_fs()->add_action( 'after_free_version_reactivation', [ '\\PGMB\\Plugin', 'free_version_reactivation' ] );
    $post_to_google_my_business = new \PGMB\Plugin( __FILE__, mbp_fs() );
    do_action( 'mbp_fs_loaded' );
    add_action( 'after_setup_theme', [ $post_to_google_my_business, 'init' ] );
}
