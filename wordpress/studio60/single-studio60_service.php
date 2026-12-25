
<?php
/**
 * Single Service Template
 *
 * @package Studio60
 */

get_header();
?>

<main id="primary" class="site-main service-single">

    <?php
    while ( have_posts() ) :
        the_post();

        $icon = function_exists( 'get_field' )
            ? get_field( 'service_icon' )
            : '';

        $description = function_exists( 'get_field' )
            ? get_field( 'service_description' )
            : '';
    ?>

        <article <?php post_class( 'service-detail' ); ?>>

            <div class="service-detail-container">

                <h1><?php the_title(); ?></h1>

                <?php if ( $icon ) : ?>
                    <div class="service-icon">
                        <?php echo esc_html( $icon ); ?>
                    </div>
                <?php endif; ?>

                <?php if ( $description ) : ?>
                    <div class="service-description">
                        <?php echo wp_kses_post( $description ); ?>
                    </div>
                <?php endif; ?>

                <div class="service-content">
                    <?php the_content(); ?>
                </div>

                <a class="back-to-services"
                   href="<?php echo esc_url( get_post_type_archive_link( 'studio60_service' ) ); ?>">
                    &larr; Back to Services
                </a>

            </div>

        </article>

    <?php endwhile; ?>

</main>

<?php get_footer(); ?>
