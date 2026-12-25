
<?php
/**
 * Projects Archive Template
 *
 * @package Studio60
 */

get_header();
?>

<main id="primary" class="site-main projects-archive">

    <section class="projects">

        <div class="projects-container">

            <h1>Our Projects</h1>

            <p class="projects-intro">
                Explore our latest creative work.
            </p>

            <div class="projects-grid">

                <?php if ( have_posts() ) : ?>

                    <?php while ( have_posts() ) : the_post(); ?>

                        <article <?php post_class( 'project-card' ); ?>>

                            <a href="<?php the_permalink(); ?>">

                                <?php if ( has_post_thumbnail() ) : ?>
                                    <?php the_post_thumbnail( 'medium_large' ); ?>
                                <?php endif; ?>

                                <h2><?php the_title(); ?></h2>

                            </a>

                            <div class="project-description">
                                <?php the_excerpt(); ?>
                            </div>

                            <?php
                            $category = function_exists( 'get_field' )
                                ? get_field( 'project_category' )
                                : '';

                            if ( $category ) :
                            ?>
                                <p><?php echo esc_html( $category ); ?></p>
                            <?php endif; ?>

                        </article>

                    <?php endwhile; ?>

                <?php else : ?>

                    <p>No projects found.</p>

                <?php endif; ?>

            </div>

            <?php the_posts_pagination(); ?>

        </div>

    </section>

</main>

<?php
get_footer();
?>
