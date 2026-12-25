
<?php
/**
 * Single Project Template
 *
 * @package Studio60
 */

get_header();
?>

<main id="primary" class="site-main single-project">

    <?php while ( have_posts() ) : the_post(); ?>

        <section class="project-hero">

            <div class="project-hero-content">

                <span class="section-label">OUR WORK</span>

                <h1><?php the_title(); ?></h1>

                <div class="project-intro">
                    <?php the_excerpt(); ?>
                </div>

                <a href="<?php echo esc_url( home_url('/projects/') ); ?>" class="back-projects">
                    ← Back to Projects
                </a>

            </div>

            <?php if ( has_post_thumbnail() ) : ?>
                <div class="project-featured-image">
                    <?php the_post_thumbnail('large'); ?>
                </div>
            <?php endif; ?>

        </section>

        <section class="project-details">

            <div class="project-details-content">

                <h2>About This Project</h2>

                <div class="project-description">
                    <?php the_content(); ?>
                </div>

            </div>

        </section>

    <?php endwhile; ?>

</main>

<?php get_footer(); ?>
