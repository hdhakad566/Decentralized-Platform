// import React, { useState, useEffect } from 'react'
// import styled from '@emotion/styled'
// import Switch from '@mui/material/Switch'

// const steps = [
//   {
//     id: 'create',
//     title: '1. Create an Account',
//     desc: 'Sign up and get instant access to our dashboard and tools.',
//     videoUrl: 'https://www.youtube.com/embed/ZfDNa-AeuaA', // YouTube embed URL
//   },
//   {
//     id: 'connect',
//     title: '2. Connect & Collaborate',
//     desc: 'Match with clients or freelancers that suit your needs.',
//     videoUrl: 'https://www.youtube.com/embed/ZfDNa-AeuaA',
//   },
//   {
//     id: 'manage',
//     title: '3. Manage Projects',
//     desc: 'Track progress, timelines, and communications in one place.',
//     videoUrl: 'https://www.youtube.com/embed/ZfDNa-AeuaA',
//   },
//   {
//     id: 'pay',
//     title: '4. Get Paid Securely',
//     desc: 'Enjoy quick, safe, and transparent payments globally.',
//     videoUrl: 'https://www.youtube.com/embed/ZfDNa-AeuaA',
//   },
// ]

// export default function OnboardingPage() {
//   const [videosEnabled, setVideosEnabled] = useState(true)
//   const [playing, setPlaying] = useState<Record<string, boolean>>(
//     () => steps.reduce((acc, s) => ({ ...acc, [s.id]: false }), {})
//   )

//   const [hasMounted, setHasMounted] = useState(false)

//   useEffect(() => {
//     setHasMounted(true)

//     const saved = localStorage.getItem('videosEnabled')
//     if (saved !== null) {
//       setVideosEnabled(saved === 'true')
//     }

//     localStorage.setItem('videosEnabled', String(videosEnabled))
//   }, [videosEnabled])

//   // Render nothing until mounted to avoid SSR mismatch
//   if (!hasMounted) {
//     return null
//   }

//   return (
//     <PageContainer>
//       <Intro>
//         <h1>How It Works</h1>
//         <p>
//           As I was reviewing the How It Works section, I’ve been thinking
//           deeply about how we can improve onboarding and platform education —
//           especially as we bring the first 1000 users into Seedshares. Because
//           Seedshares is a new platform with a new flow, there are no tutorials
//           out there yet. It’s on us.
//         </p>
//         <ToggleRow>
//           <label>Instructional Videos</label>
//           <Switch
//             checked={videosEnabled}
//             onChange={() => setVideosEnabled((v) => !v)}
//             color="secondary"
//           />
//         </ToggleRow>
//       </Intro>

//       <Grid>
//         {steps.map(({ id, title, desc, videoUrl }) => (
//           <Card key={id}>
//             <CardHeader>
//               <h3>{title}</h3>
//               <p>{desc}</p>
//             </CardHeader>

//             {videosEnabled && (
//               <VideoWrapper>
//                 {playing[id] ? (
//                   videoUrl.includes('youtube') ? (
//                     <iframe
//                       width="100%"
//                       height="100%"
//                       src={videoUrl}
//                       frameBorder="0"
//                       allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
//                       allowFullScreen
//                     ></iframe>
//                   ) : (
//                     <video
//                       src={videoUrl}
//                       autoPlay
//                       muted
//                       controls
//                       playsInline
//                       onEnded={() =>
//                         setPlaying((p) => ({ ...p, [id]: false }))
//                       }
//                     />
//                   )
//                 ) : (
//                   <Placeholder
//                     onClick={() =>
//                       setPlaying((p) => ({ ...p, [id]: true }))
//                     }
//                   >
//                     ▶︎ Play
//                   </Placeholder>
//                 )}
//                 <SkipButton
//                   onClick={() =>
//                     setPlaying((p) => ({ ...p, [id]: false }))
//                   }
//                 >
//                   Skip
//                 </SkipButton>
//               </VideoWrapper>
//             )}
//           </Card>
//         ))}
//       </Grid>
//     </PageContainer>
//   )
// }

// // ——— styled components ———

// const PageContainer = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 40px 20px;
//   color: #fff;
//   font-family: sans-serif;
// `

// const Intro = styled.div`
//   text-align: center;
//   margin-bottom: 40px;
//   h1 {
//     font-size: 2.5rem;
//     margin-bottom: 16px;
//   }
//   p {
//     font-size: 1.1rem;
//     color: #ccc;
//     line-height: 1.5;
//   }
// `

// const ToggleRow = styled.div`
//   margin-top: 16px;
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   label {
//     font-weight: bold;
//   }
// `

// const Grid = styled.div`
//   display: grid;
//   gap: 24px;
//   grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//   perspective: 1200px;  /* enable the 3D effect for child elements */
// `

// const Card = styled.div`
//   background: #1f1f1f;
//   border-radius: 12px;
//   overflow: hidden;
//   display: flex;
//   flex-direction: column;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
//   transform-style: preserve-3d; /* enable 3D effect */
//   transition: transform 0.4s ease, box-shadow 0.4s ease;
  
//   /* 3D animation on hover */
//   &:hover {
//     transform: perspective(800px) rotateY(15deg) rotateX(5deg);
//     box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
//   }
// `

// const CardHeader = styled.div`
//   padding: 24px;
//   h3 {
//     margin: 0;
//     font-size: 1.25rem;
//   }
//   p {
//     color: #bbb;
//     margin-top: 8px;
//   }
// `

// const VideoWrapper = styled.div`
//   position: relative;
//   background: #000;
//   height: 180px;
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   video {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }

//   iframe {
//     width: 100%;
//     height: 100%;
//   }
// `

// const Placeholder = styled.div`
//   color: #fff;
//   font-size: 1.5rem;
//   cursor: pointer;
//   padding: 12px 24px;
//   background: rgba(0, 0, 0, 0.6);
//   border-radius: 4px;
// `

// const SkipButton = styled.button`
//   position: absolute;
//   bottom: 8px;
//   right: 8px;
//   background: rgba(255, 255, 255, 0.2);
//   color: #fff;
//   border: none;
//   padding: 6px 12px;
//   border-radius: 4px;
//   cursor: pointer;
//   font-size: 0.85rem;
// `



import React from 'react'

const onboardingpage = () => {
  return (
    <div>onboardingpage</div>
  )
}

export default onboardingpage