// J-CORPORATION — CONFIGURATION DES CONTENUS
// Ce fichier est le point d'entrée pour modifier les projets sans toucher au HTML.
// IMPORTANT : les chemins GitHub respectent les majuscules/minuscules (.jpg ≠ .JPG).
// Images : placer les fichiers dans assets/media/ puis copier leur nom exact.
// Vidéos YouTube : utiliser https://www.youtube.com/embed/IDENTIFIANT
// Conserver les virgules entre les champs et entre les blocs.
// Les éléments provisoires sans fichier affichent un emplacement de remplacement.
window.JCORP = {

    // ========== 01 — IDENTITÉ VISUELLE ========== //
    logo: 'assets/media/logo-jcorp.webp',
    email: 'the.jhon.corporation@gmail.com',
    phone: '',

    // ========== 03 — RÉSEAUX SOCIAUX ET FORMULAIRE ========== //
    youtube: 'https://www.youtube.com/@J-Corporation',
    formEndpoint: 'https://formspree.io/f/mnpvnlyz',
    riffleSite: '',

    // ========== 04 — ACCUEIL : showreel et vidéo de fond ========== //
    showreel: 'https://www.youtube.com/embed/qqGNhWxBrsY',
    showreelBackground: 'assets/media/showreel.mp4',
    // Accueil : conserver l'image originale pour le plein écran.
    showreelPoster: 'assets/media/showreelPoster.png',
    riffleTrailer: 'https://www.youtube.com/embed/CJlY6nMi4Sg',
    riffleBanner: 'assets/media/riffle-banner.webp',
    rifflePoster: 'assets/media/riffle-poster.webp',

    // ========== 06 — À PROPOS : visuels (actuellement définis dans a-propos.html) ========== //
    aboutPhoto: '',
    backstagePhoto: 'assets/media/backstage.jpg',

    // ========== 07 — PARTENAIRES ========== //
    partners: [], // Exemple : {name:'Nom autorisé', image:'assets/media/logo.png'}

    // ========== 08 — ÉQUIPE : dupliquer un bloc pour ajouter un membre ========== //
    team: [
        {
            name: 'Jonathan Mpoyi',
            role: 'CEO — J-Corporation',
            image: 'assets/media/jhon.JPG'
        },
        {
            name: 'Nom du membre',
            role: 'Fonction',
            image: '' // Fichier à ajouter : assets/media/team-02.jpg
        },
        {
            name: 'Nom du membre',
            role: 'Fonction',
            image: '' // Fichier à ajouter : assets/media/team-03.jpg
        }
    ],
    // Vidéos MP4 de la section « Dans les coulisses ».
    // Déposer les fichiers dans assets/media/, puis adapter les chemins.

    // ========== 09 — VIDÉOS DES COULISSES ========== //
    stills: [
        {
            title: 'Coulisses 1',
            video: 'assets/media/coulisses-01.mp4'
        },
        {
            title: 'Coulisses 2',
            video: 'assets/media/coulisses-02.mp4'
        },
        {
            title: 'Coulisses 3',
            video: 'assets/media/coulisses-03.mp4'
        }
    ],

    // ========== 10 — PRODUCTIONS ORIGINALES : dupliquer un bloc pour ajouter un projet ========== //
    originals: [
        {
            title: 'RIFFLE',
            genre: 'Série • Action / Thriller',
            image: 'assets/media/riffle-banner.webp',
            link: '#riffle-details'
        },
        {
            title: 'Production 02',
            genre: 'Genre à définir',
            image: '', // Fichier à ajouter : assets/media/production-02.jpg
            link: ''
        },
        {
            title: 'Production 03',
            genre: 'Genre à définir',
            image: '', // Fichier à ajouter : assets/media/production-03.jpg
            link: ''
        }
    ],

    // ========== 11 — PORTFOLIO : catégories, miniatures et médias ========== //
    // title : titre affiché ; category : catégorie du projet ; type : video ou photo.
    // thumbnail : miniature (WebP conseillé) ; media : vidéo intégrée ou image.
    // description, client, year : informations dans la fenêtre du projet.
    // La catégorie Wedding personnalisée est rattachée au filtre Événements dans site.js.
    // Pour ajouter un projet, dupliquer un bloc { ... } et conserver la virgule.
    projects: [
        {
            title: 'Demo reel 2026',
            category: 'Prod',
            type: 'video',
            thumbnail: 'assets/media/showreelPoster.webp',
            media: 'https://www.youtube.com/embed/qqGNhWxBrsY',
            description: '',
            client: '',
            year: '2026'
        },
        {
            title: 'Playground EP 1',
            category: 'Prod',
            type: 'video',
            thumbnail: 'assets/media/ep-sans.webp',
            media: 'https://www.youtube.com/embed/QuFzx_jfYko',
            description: '',
            client: '',
            year: '2026'
        },
        {
            title: 'Clip musical 01',
            category: 'Clips',
            type: 'video',
            thumbnail: 'assets/media/clip-01.JPG',
            media: 'https://www.youtube.com/embed/Vk8AQclhGTY?si=SGGNcF5FIYFI1oUv',
            description: '',
            client: '',
            year: '2026'
        },
        {
            title: 'Événement 01',
            category: 'Now and Forever film - Wedding',
            type: 'video',
            thumbnail: 'assets/media/event-01.JPG',
            media: 'https://www.youtube.com/embed/uuzpCf0wLFA',
            description: '',
            client: '',
            year: '2026'
        },
        {
            title: 'Publicité 01',
            category: 'Publicités',
            type: 'video',
            thumbnail: 'assets/media/pub-01.webp',
            media: 'https://www.youtube.com/embed/CivEjcAK5D0',
            description: '',
            client: '',
            year: '2026'
        },
        {
            title: 'Masterclass',
            category: 'Prod',
            type: 'video',
            thumbnail: 'assets/media/riffle-banner.jpg',
            media: 'https://www.youtube.com/embed/vzCJhC4It-E',
            description: 'Série originale de la J-Corporation.',
            client: 'J-Corporation',
            year: ''
        }
    ]
};
