import {type FC, useEffect, useRef} from 'react';
import {Box} from "@mui/material";
import imageKira from "../images/image-kira.jpg";
//@ts-ignore
import ScrollReveal from 'scrollreveal'
import {uiComponents} from "../data/uiComponents.ts";

const {AvatarTitle, AvatarParagraph, CardTitle, CardInfo} = uiComponents

const Recommend: FC = () => {
    const recommendRef = useRef(null);

    useEffect(() => {
        const sr = ScrollReveal({
            reset: true,
            distance: '450px'
        })

        sr.reveal(recommendRef.current, {
            origin: 'left',
            duration: 1500
        })
    }, []);

    return (
        <Box className="main__recommend" ref={recommendRef}>

            <Box className="recommend__header">

                <Box className="header__user">

                    <img src={imageKira} alt="" className="user__image"/>
                    <AvatarTitle className="user__title" sx={{
                        color: 'hsl(219, 29%, 14%)'
                    }}>Kira Whittle</AvatarTitle>
                    <AvatarParagraph className="user__info" sx={{
                        color: 'hsl(217, 19%, 35%)'
                    }}>Verified Graduate</AvatarParagraph>

                </Box>

                <Box className="content__user">

                    <CardTitle className="user__title" sx={{
                        color: 'hsl(217, 19%, 35%)',
                        width: '12em'
                    }}>Such a life-changing experience. Highly recommended!</CardTitle>

                </Box>

                <Box className="footer__user">

                    <CardInfo className="user__info" sx={{
                        color: 'hsl(217, 19%, 35%)',
                        width: '91%',
                        lineHeight: '17.99px'
                    }}>“ Before joining the bootcamp, I’ve never written a line of code. I needed some structure from
                        professionals who can help me learn programming step by step. I was encouraged to enroll by a former
                        student of theirs who can only say wonderful things about the program. The entire curriculum and staff
                        did not disappoint. They were very hands-on and I never had to wait long for assistance. The agile team
                        project, in particular, was outstanding. It took my learning to the next level in a way that no tutorial
                        could ever have. In fact, I’ve often referred to it during interviews as an example of my developent
                        experience. It certainly helped me land a job as a full-stack developer after receiving multiple offers.
                        100% recommend! ”</CardInfo>

                </Box>

            </Box>

        </Box>
    )
}

export default Recommend;