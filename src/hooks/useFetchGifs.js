import { useState, useEffect } from "react";
import { buscarGifs } from '../helpers/getGifs';


export const useFetchGifs = (category) => {
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        buscarGifs(category)
            .then(newImages => {
                setImages(newImages);
                setIsLoading(false);
            });
    }, [category])

    return {   
        images,
        isLoading
    }
}