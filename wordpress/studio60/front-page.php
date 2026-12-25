<?php
/**
 * Template for the homepage
 *
 * @package Studio60
 */

get_header();

$current_lang = function_exists( 'pll_current_language' )
    ? ( pll_current_language( 'slug' ) ?: 'en' )
    : 'en';
$is_french = ( 'fr' === $current_lang );

$t = static function ( $english, $french ) use ( $is_french ) {
    return $is_french ? $french : $english;
};
?>

<main id="primary" class="site-main">

    <section class="hero">
        <div class="hero-content">
            <h1><?php echo esc_html( $t( 'We Create Digital Experiences', 'Nous créons des expériences digitales' ) ); ?></h1>
            <p><?php echo esc_html( $t( 'Creative solutions for modern businesses. We combine design, technology and innovation.', 'Des solutions créatives pour les entreprises modernes. Nous allions design, technologie et innovation.' ) ); ?></p>
            <a href="<?php echo esc_url( $is_french ? home_url( '/fr/contact/' ) : home_url( '/contact/' ) ); ?>" class="hero-button">
                <?php echo esc_html( $t( 'Get in Touch', 'Nous contacter' ) ); ?>
            </a>
        </div>
    </section>

    <section class="services">
        <div class="services-container">
            <h2><?php echo esc_html( $t( 'Our Services', 'Nos services' ) ); ?></h2>
            <p class="services-intro">
                <?php echo esc_html( $t( 'We help businesses grow through creative digital solutions.', 'Nous aidons les entreprises à se développer grâce à des solutions digitales créatives.' ) ); ?>
            </p>

            <div class="services-grid">
                <?php
                $services_query = new WP_Query(
                    array(
                        'post_type'      => 'studio60_service',
                        'posts_per_page' => 3,
                        'post_status'    => 'publish',
                        'lang'           => $current_lang,
                    )
                );

                if ( $services_query->have_posts() ) :
                    while ( $services_query->have_posts() ) :
                        $services_query->the_post();
                        ?>
                        <article class="service-card">
                            <div class="service-icon">
                                <?php echo esc_html( get_field( 'service_icon' ) ); ?>
                            </div>
                            <h3><?php the_title(); ?></h3>
                            <p><?php echo esc_html( get_field( 'service_description' ) ); ?></p>
                        </article>
                        <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                    ?>
                    <p><?php echo esc_html( $t( 'No services available yet.', 'Aucun service disponible pour le moment.' ) ); ?></p>
                <?php endif; ?>
            </div>

            <div class="services-button">
                <a href="<?php echo esc_url( get_post_type_archive_link( 'studio60_service' ) ); ?>">
                    <?php echo esc_html( $t( 'View All Services', 'Voir tous les services' ) ); ?>
                </a>
            </div>
        </div>
    </section>

    <section class="projects">
        <div class="projects-container">
            <h2><?php echo esc_html( $t( 'Our Latest Projects', 'Nos derniers projets' ) ); ?></h2>
            <p class="projects-intro">
                <?php echo esc_html( $t( 'Discover some of our recent creative work.', 'Découvrez quelques-unes de nos réalisations récentes.' ) ); ?>
            </p>

            <div class="projects-grid">
                <?php
                $projects_query = new WP_Query(
                    array(
                        'post_type'      => 'studio60_project',
                        'posts_per_page' => 3,
                        'post_status'    => 'publish',
                        'lang'           => $current_lang,
                    )
                );

                if ( $projects_query->have_posts() ) :
                    while ( $projects_query->have_posts() ) :
                        $projects_query->the_post();
                        ?>
                        <article class="project-card">
                            <a href="<?php the_permalink(); ?>">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <?php the_post_thumbnail( 'large' ); ?>
                                <?php endif; ?>
                                <h3><?php the_title(); ?></h3>
                            </a>
                            <div class="project-excerpt">
                                <?php the_excerpt(); ?>
                            </div>
                        </article>
                        <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                    ?>
                    <p><?php echo esc_html( $t( 'No projects available yet.', 'Aucun projet disponible pour le moment.' ) ); ?></p>
                <?php endif; ?>
            </div>

            <div class="projects-button">
                <a href="<?php echo esc_url( get_post_type_archive_link( 'studio60_project' ) ); ?>">
                    <?php echo esc_html( $t( 'View All Projects', 'Voir tous les projets' ) ); ?>
                </a>
            </div>
        </div>
    </section>

    <section class="about">
        <div class="about-container">
            <div class="about-content">
                <h2><?php echo esc_html( $t( 'About Studio60', 'À propos de Studio60' ) ); ?></h2>
                <p><?php echo esc_html( $t( 'Studio60 is a creative digital agency focused on building modern websites and innovative digital experiences.', 'Studio60 est une agence digitale créative dédiée à la création de sites modernes et d’expériences digitales innovantes.' ) ); ?></p>
                <p><?php echo esc_html( $t( 'We combine creativity, technology and strategy to help businesses grow and succeed online.', 'Nous allions créativité, technologie et stratégie pour aider les entreprises à grandir en ligne.' ) ); ?></p>
                <a href="<?php echo esc_url( $is_french ? home_url( '/fr/contact/' ) : home_url( '/contact/' ) ); ?>" class="hero-button">
                    <?php echo esc_html( $t( "Let's Work Together", 'Travaillons ensemble' ) ); ?>
                </a>
            </div>
        </div>
    </section>

    <section class="contact">
        <div class="contact-container">
            <h2><?php echo esc_html( $t( "Let's Talk About Your Project", 'Parlons de votre projet' ) ); ?></h2>
            <p><?php echo esc_html( $t( "Have an idea? Let's work together and create something amazing.", 'Vous avez une idée ? Collaborons pour créer quelque chose d’ambitieux.' ) ); ?></p>
            <a href="mailto:contact@studio60.com" class="contact-button">
                <?php echo esc_html( $t( 'Contact Us', 'Contactez-nous' ) ); ?>
            </a>
        </div>
    </section>

</main>

<?php
get_footer();