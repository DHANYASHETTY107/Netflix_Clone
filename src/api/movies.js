const mockMovies = [
  {
    id: '1',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    genre: 'Action',
    releaseDate: 'July 18, 2008',
    rating: 9.0,
    imageUrl: '/images/dark_knight.jpeg',
  },
  {
    id: '2',
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genre: 'Science Fiction',
    releaseDate: 'July 16, 2010',
    rating: 8.8,
    imageUrl: '/images/inception.jpeg',
  },
  {
    id: '3',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    genre: 'Science Fiction',
    releaseDate: 'November 7, 2014',
    rating: 8.6,
    imageUrl: '/images/interstellar.jpeg',
  },
  {
    id: '4',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    genre: 'Science Fiction',
    releaseDate: 'March 31, 1999',
    rating: 8.7,
    imageUrl: '/images/the_matrix.jpeg',
  },
  {
    id: '5',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    genre: 'Crime',
    releaseDate: 'October 14, 1994',
    rating: 8.9,
    imageUrl: '/images/pulp_fiction.jpeg',
  },
  {
    id: '6',
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    genre: 'Drama',
    releaseDate: 'July 6, 1994',
    rating: 8.8,
    imageUrl: '/images/forrest_gump.jpeg',
  },
  {
    id: '7',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
    genre: 'Fantasy',
    releaseDate: 'December 19, 2001',
    rating: 8.8,
    imageUrl: '/images/lord.jpeg',
  },
  {
    id: '8',
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genre: 'Crime',
    releaseDate: 'March 24, 1972',
    rating: 9.2,
    imageUrl: '/images/godfather.jpeg',
  },
  {
    id: '9',
    title: 'Mad Max: Fury Road',
    description: 'In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrannical warlord and his army in a high-speed chase.',
    genre: 'Action',
    releaseDate: 'May 15, 2015',
    rating: 8.1,
    imageUrl: '/images/mad_max.jpeg',
},
{
    id: '10',
    title: 'John Wick',
    description: 'An ex-hitman comes out of retirement to track down the gangsters who killed his dog and stole his car.',
    genre: 'Action',
    releaseDate: 'October 24, 2014',
    rating: 7.4,
    imageUrl: '/images/john_wick.jpeg',
},
{
    id: '11',
    title: 'Mission: Impossible – Fallout',
    description: 'Ethan Hunt and his IMF team race against time after a mission goes wrong, facing old allies and new enemies.',
    genre: 'Action',
    releaseDate: 'July 27, 2018',
    rating: 7.7,
    imageUrl: '/images/mission.jpg',
},
{
    id: '12',
    title: 'The Departed',
    description: 'An undercover cop and a mole in the police try to identify each other while infiltrating an Irish gang in Boston.',
    genre: 'Crime',
    releaseDate: 'October 6, 2006',
    rating: 8.5,
    imageUrl: '/images/thedeparted.jpeg',
},
{
    id: '13',
    title: 'Se7en',
    description: 'Two detectives hunt a serial killer who uses the seven deadly sins as his motives.',
    genre: 'Crime',
    releaseDate: 'September 22, 1995',
    rating: 8.6,
    imageUrl: '/images/seven.jpeg',
},
{
    id: '14',
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency.',
    genre: 'Drama',
    releaseDate: 'September 23, 1994',
    rating: 9.3,
    imageUrl: '/images/shawshank.jpeg',
},
{
    id: '15',
    title: 'A Beautiful Mind',
    description: 'A brilliant mathematician struggles with schizophrenia while making groundbreaking contributions to his field.',
    genre: 'Drama',
    releaseDate: 'December 21, 2001',
    rating: 8.2,
    imageUrl: '/images/beautiful.jpeg',
},
{
    id: '16',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    description: 'An orphaned boy discovers he is a wizard and attends a magical school, where he uncovers a dark secret.',
    genre: 'Fantasy',
    releaseDate: 'November 16, 2001',
    rating: 7.6,
    imageUrl: '/images/harrypoter.jpeg',
}


  
];

export const getMovies = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockMovies);
    }, 500); // Simulate network delay
  });
};

export const getMovieById = id => {
  return new Promise(resolve => {
    setTimeout(() => {
      const movie = mockMovies.find(m => m.id === id);
      resolve(movie);
    }, 500);
  });
};
