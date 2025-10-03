import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import imageJeanette from "../images/image-jeanette.jpg";
//@ts-ignore
import ScrollReveal from 'scrollreveal'
import {uiComponents} from "../data/uiComponents.ts";

const {AvatarTitle, AvatarParagraph, CardTitle, CardInfo} = uiComponents

const Overall: FC = () => {
    const overallRef = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '450px'
        })

        sr.reveal(overallRef.current, {
            origin: 'left',
            duration: 1500,
            delay: 1250
        })
    }, []);

    return (
        <Box className="main__overall" ref={overallRef}>

            <Box className="overall__header">

                <Box className="header__user">

                    <img src={imageJeanette} alt="" className="user__image"/>
                    <AvatarTitle className="user__title" sx={{
                        color: 'hsl(219, 29%, 14%)'
                    }}>Jeanette Harmon</AvatarTitle>
                    <AvatarParagraph className="user__info" sx={{
                        color: 'hsl(217, 19%, 35%)'
                    }}>Verified Graduate</AvatarParagraph>

                </Box>

                <Box className="content__user">

                    <CardTitle className="user__title" sx={{
                        color: 'hsl(217, 19%, 35%)',
                        width: '93%'
                    }}>An overall wonderful and rewarding experience</CardTitle>

                </Box>

                <Box className="footer__user">

                    <CardInfo className="user__info" sx={{
                        color: 'hsl(217, 19%, 35%)',
                        width: '93%',
                        lineHeight: '17.99px'
                    }}>“ Thank you for the wonderful experience! I now have a job I really enjoy, and make a good living
                        while doing something I love. ”</CardInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Overall;