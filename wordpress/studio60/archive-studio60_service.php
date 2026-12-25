
<?php
/**
 * Archive template for Studio60 Services
 *
 * @package Studio60
 */

get_header();

?>

<main id="primary" class="site-main services-archive">

    <section class="services-section">
        <div class="services-container">

            <h1 class="services-title">Our Services</h1>

            <p class="services-intro">
                We create digital experiences that help businesses grow.
            </p>

            <div class="services-grid">

                <?php if ( have_posts() ) : ?>

                    <?php while ( have_posts() ) : the_post(); ?>

                        <article class="service-card">

                            <div class="service-icon">
                                <?php the_field('service_icon'); ?>
                            </div>

                            <h2><?php the_title(); ?></h2>

                            <p>
                                <?php the_field('service_description'); ?>
                            </p>

                            <a href="<?php the_permalink(); ?>" class="service-link">
                                View Service
                            </a>

                        </article>

                    <?php endwhile; ?>

                <?php else : ?>

                    <p>No services available yet.</p>

                <?php endif; ?>

            </div>

        </div>
    </section>

</main>

<?php get_footer(); ?>
