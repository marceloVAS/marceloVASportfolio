import hiddenGemsImg from '../assets/img/hiddengems-app.jpg'
import beerStashImg from '../assets/img/beerstash.jpg'
import uImpactifyImg from '../assets/img/uimpactify.jpg'
import agoraImg from '../assets/img/agora.jpg'

export const projects = [
    {
        id: 'hidden-gems',
        title: 'Hidden Gems',
        image: hiddenGemsImg,
        description:
            'Hidden Gems is a song recommendation tool built using Spotify API and React. Using an artist of your choice it will recommend similar but less known artists inside the platform.',
        linkText: 'More About Hidden Gems',
        linkHref: 'projects/hidden-gems',
    },
    {
        id: 'beer-stash',
        title: 'Beer Stash',
        image: beerStashImg,
        description:
            'Beer Stash is an eCommerce platform focused on craft beers with reviews and tips from the community, together with a crowdfunding system to help smaller breweries to keep making batches even with the pandemic closures, also giving consumers the local beers that are just not available.',
        linkText: 'More About Beer Stash',
        linkHref: 'projects/beer-stash',
    },
    {
        id: 'u-impactify',
        title: 'U-Impactify',
        image: uImpactifyImg,
        description:
            'U-impactify came as a solution it is supposed to be the e-learning platform that is going to fulfill all the teaching needs of NGOs but also a place where professionals from the area will meet and exchange ideas.',
        linkText: 'More About U-Impactify',
        linkHref: 'projects/u-impactify',
    },
    {
        id: 'agora',
        title: 'Ágora',
        image: agoraImg,
        description:
            'Ágora has the goal to rethink the Design Thinking methodology together with DMAIC creating solutions that are, economically viable, socially just, and ecologically correct, using what we named Sustainable Design Thinking. The platform let`s any interested stakeholders gather and elaborate projects that will help improve their communities and evolve smart cities across the globe.',
        linkText: 'More About Ágora',
        linkHref: 'https://www.behance.net/gallery/103594201/Agora',
    },
  // Add more projects here following the exact same structure
];