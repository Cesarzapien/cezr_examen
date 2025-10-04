import React from 'react';

const ImageGallery = () => {
    const images = [
        {
            src: '/screenshots/idyllic-summer-landscape-clear-mountain-lake-alps.webp',
            alt: 'Paisaje de verano'
        },
        {
            src: '/screenshots/Landscape-Photography-steps.jpg',
            alt: 'Paisaje de montana'
        }
    ];

    return (
        <div className="row">
            {images.map((image, index) => (
                <div className="col-md-6" key={index}>
                    <img src={image.src} className="img-fluid rounded mb-3" alt={image.alt} />
                </div>
            ))}
        </div>
    );
};

export default ImageGallery;
