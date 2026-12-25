
<?php
/**
 * Single Project Template
 *
 * @package Studio60
 */

get_header();
?>

<main id="primary" class="site-main project-single">

    <?php
    while ( have_posts() ) :
        the_post();

        $category = function_exists( 'get_field' ) ? get_field( 'project_category' ) : '';
        $client   = function_exists( 'get_field' ) ? get_field( 'client_name' ) : '';
        $url      = function_exists( 'get_field' ) ? get_field( 'project_url' ) : '';
    ?>

        <article <?php post_class( 'project-detail' ); ?>>

            <div class="project-detail-container">

                <h1><?php the_title(); ?></h1>

                <?php if ( has_post_thumbnail() ) : ?>
                    <div class="project-featured-image">
                        <?php the_post_thumbnail( 'large' ); ?>
                    </div>
                <?php endif; ?>

                <div class="project-description">
                    <?php the_content(); ?>
                </div>

                <?php if ( $category ) : ?>
                    <p><strong>Category:</strong>
                        <?php echo esc_html( $category ); ?>
                    </p>
                <?php endif; ?>

                <?php if ( $client ) : ?>
                    <p><strong>Client:</strong>
                        <?php echo esc_html( $client ); ?>
                    </p>
                <?php endif; ?>

                <?php if ( $url ) : ?>
                    <p>
                        <a href="<?php echo esc_url( $url ); ?>"
                           target="_blank"
                           rel="noopener noreferrer">
                            View Project
                        </a>
                    </p>
                <?php endif; ?>

            </div>

        </article>

    <?php endwhile; ?>

</main>

<?php
get_footer();
?>
