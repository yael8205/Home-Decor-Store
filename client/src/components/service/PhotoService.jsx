export const PhotoService = {
        getData() {
            return [
                {
                    itemImageSrc: 'http://localhost:3000/imgHomepage/13.jpg',
                    thumbnailImageSrc: 'http://localhost:3000/imgHomepage/13.jpg',
                    alt: 'Description for Image 1',
                    title: 'Title 1'
                },
                {
                    itemImageSrc: 'http://localhost:3000/imgHomepage/2.webp',
                    thumbnailImageSrc: 'http://localhost:3000/imgHomepage/2.webp',
                    alt: 'Description for Image 2',
                    title: 'Title 2'
                },
                {
                    itemImageSrc: 'http://localhost:3000/imgHomepage/3.webp',
                    thumbnailImageSrc: 'http://localhost:3000/imgHomepage/3.webp',
                    alt: 'Description for Image 3',
                    title: 'Title 3'
                },
                {
                    itemImageSrc: 'http://localhost:3000/imgHomepage/14.jpg',
                    thumbnailImageSrc: 'http://localhost:3000/imgHomepage/167A0167-768x512.jpg',
                    alt: 'Description for Image 4',
                    title: 'Title 4'
                }
        

            ];
        },

        getImages() {
            return Promise.resolve(this.getData());
        }
    };

    