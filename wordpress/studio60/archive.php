
<?php
/**
 * Archive Template - Studio60
 *
 * @package Studio60
 */

get_header();
?>

<main id="primary" class="site-main projects-archive">

    <section class="projects-section">

        <div class="projects-header">
            <span class="section-label">MY WORK</span>
            <h1>Our Projects</h1>
            <p>
                Explore our creative projects and discover
                how we transform ideas into digital experiences.
            </p>
        </div>

        <?php if ( have_posts() ) : ?>

            <div class="projects-grid">

                <?php while ( have_posts() ) : the_post(); ?>

                    <article class="project-card">

                        <?php if ( has_post_thumbnail() ) : ?>
                            <a href="<?php the_permalink(); ?>">
                                <?php the_post_thumbnail('large'); ?>
                            </a>
                        <?php endif; ?>

                        <div class="project-content">

                            <h2>
                                <a href="<?php the_permalink(); ?>">
                                    <?php the_title(); ?>
                                </a>
                            </h2>

                            <div class="project-description">
                                <?php the_excerpt(); ?>
                            </div>

                            <a class="project-link" href="<?php the_permalink(); ?>">
                                View Project →
                            </a>

                        </div>

                    </article>

                <?php endwhile; ?>

            </div>

            <?php the_posts_navigation(); ?>

        <?php else : ?>

            <p>No projects found.</p>

        <?php endif; ?>

    </section>

</main>

<?php
get_footer();
