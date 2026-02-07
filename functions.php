<?php
// Enqueue styles and scripts
function hello_elementor_child_assets() {

    /* =====================
     * Styles
     * ===================== */
    wp_enqueue_style(
        'hello-elementor-parent-style',
        get_template_directory_uri() . '/style.css'
    );

    wp_enqueue_style(
        'hello-elementor-child-style',
        get_stylesheet_uri(),
        array('hello-elementor-parent-style')
    );

    /* =====================
     * GSAP Scripts
     * ===================== */
    wp_enqueue_script(
        'gsap-core',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js',
        array(),
        '3.13.0',
        true
    );

    wp_enqueue_script(
        'gsap-scrolltrigger',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js',
        array('gsap-core'),
        '3.13.0',
        true
    );

    /* =====================
     * Conditional Custom JS
     * ===================== */

    // If Recruit page → load recruit.js
    if ( is_page('recruit') ) {
        wp_enqueue_style(
            'recruit-css',
            get_stylesheet_directory_uri() . '/css/recruit.css',
            array('hello-elementor-child-style'),
            '1.0.0'
        );

        wp_enqueue_script(
            'recruit-js',
            get_stylesheet_directory_uri() . '/js/recruit.js',
            array('gsap-core', 'gsap-scrolltrigger'),
            '1.0.0',
            true
        );
    } 
    // Otherwise → load juice.js
    else {
        wp_enqueue_style(
            'juice-css',
            get_stylesheet_directory_uri() . '/css/juice.css',
            array('hello-elementor-child-style'),
            '1.0.0'
        );

        wp_enqueue_script(
            'juice-js',
            get_stylesheet_directory_uri() . '/js/juice.js',
            array('gsap-core', 'gsap-scrolltrigger'),
            '1.0.0',
            true
        );
    }
}

add_action('wp_enqueue_scripts', 'hello_elementor_child_assets');