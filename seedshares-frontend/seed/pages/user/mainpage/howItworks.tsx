import React, { useState } from 'react';
import styled from '@emotion/styled';
// import styled from 'styled-components';
// Styling for the "How It Works" section
const HowItWorksContainer = styled.section`
  padding: 4rem 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  text-align: center;
`;

// Styling for each "Tile"
 interface TileProps {
  showVideo?: boolean;
}

const Tile = styled.div<TileProps>`
  background: #1a1a1a;  /* Darker background */
  border-radius: 0.5rem;
  padding: 2rem;
  position: relative;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }

  & .video-container {
    display: ${({ showVideo }) => (showVideo ? 'block' : 'none')};
    background: rgba(0, 0, 0, 0.7); /* Slightly darker background for video container */
    padding: 1rem;
    border-radius: 10px;
  }
`;

// export default Tile;

const VideoPlayer = styled.video`
  max-width: 100%;
  border-radius: 10px;
  height: auto;
`;

const TileTitle = styled.h3`
  font-size: 1.25rem;
  margin-top: 1rem;
  color: #fff;  /* Title color in white for better contrast */
`;

const TileSubtitle = styled.p`
  color: #bbb;  /* Lighter subtitle color */
  font-size: 1rem;
  margin-top: 0.5rem;
`;

// Toggle Button for closing video
const ToggleButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(0, 0, 0, 0.6);
  color: #fff;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  border-radius: 50%;
  font-size: 1.2rem;

  &:hover {
    background-color: rgba(0, 0, 0, 0.8);
  }
`;

// Chat Icon Styling
const AIChatIcon = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #ffcc00;
  color: #000;
  border-radius: 50%;
  padding: 10px;
  cursor: pointer;
  font-size: 1.5rem;
  z-index: 2;
  transition: background-color 0.3s;

  &:hover {
    background-color: #e0b800;
  }
`;

// Link for learning more
const VideoLink = styled.a`
  position: absolute;
  bottom: 10px;
  left: 10px;
  background-color: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 8px 16px;
  border-radius: 5px;
  font-size: 1rem;
  text-decoration: none;

  &:hover {
    background-color: rgba(0, 0, 0, 0.9);
  }
`;

// Chat Modal Styling for Dark Theme
 interface ChatModalProps {
  show?: boolean;
}

const ChatModal = styled.div<ChatModalProps>`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 320px;
  height: 450px;
  background: #181818;  /* Dark background for modal */
  border-radius: 10px;
  box-shadow: 0px 0px 15px rgba(0, 0, 0, 0.3);
  display: ${({ show }) => (show ? 'block' : 'none')};
  z-index: 1000;
  overflow: hidden;
`;


// Chat Header Styling
const ChatHeader = styled.div`
  background-color: #168c56;
  color: #fff;
  padding: 12px;
  text-align: center;
  font-weight: bold;
  border-radius: 10px 10px 0 0;
`;

// Chat Body Styling
const ChatBody = styled.div`
  padding: 10px;
  height: 80%;
  overflow-y: auto;
  background-color: #222;  /* Darker body background */
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

// Chat Input Styling
const ChatInput = styled.input`
  width: calc(100% - 20px);
  padding: 10px;
  margin: 10px;
  border-radius: 5px;
  border: 1px solid #555;
  background-color: #333;
  color: #fff;

  &:focus {
    outline: none;
    border: 1px solid #ffcc00;
  }
`;

const HowItWorks = () => {
  const [showVideo, setShowVideo] = useState(true);
  const [showChat, setShowChat] = useState(false);  // State to toggle chat modal visibility

  const toggleVideo = () => {
    setShowVideo(!showVideo);
  };

  const toggleChat = () => {
    setShowChat(!showChat); // Toggle the visibility of the chat modal
  };

  return (
    <HowItWorksContainer>
      {/* Tile 1 */}
      <Tile showVideo={showVideo}>
        <div className="video-container">
          <ToggleButton onClick={toggleVideo}>X</ToggleButton>
          <iframe
            width="100%"
            height="185"
            src="https://www.youtube.com/embed/FjEJ0yahkGw"
            title="Get Paid Securely"
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <TileTitle>Create an Account</TileTitle>
        <TileSubtitle>Learn how to create an account quickly and easily.</TileSubtitle>
        <VideoLink href="/knowledge-base/create-account" target="_blank">Learn More</VideoLink>
        <AIChatIcon onClick={toggleChat}>💬</AIChatIcon> {/* Trigger chat modal */}
      </Tile>

      {/* Tile 2 */}
      <Tile showVideo={showVideo}>
        <div className="video-container">
          <ToggleButton onClick={toggleVideo}>X</ToggleButton>
          <iframe
            width="100%"
            height="185"
            src="https://www.youtube.com/embed/FjEJ0yahkGw"
            title="Connect & Collaborate"
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <TileTitle>Connect & Collaborate</TileTitle>
        <TileSubtitle>Learn how to collaborate with others in your projects.</TileSubtitle>
        <VideoLink href="/knowledge-base/connect-collaborate" target="_blank">Learn More</VideoLink>
        <AIChatIcon onClick={toggleChat}>💬</AIChatIcon> {/* Trigger chat modal */}
      </Tile>

        {/* Tile 2 */}
      <Tile showVideo={showVideo}>
        <div className="video-container">
          <ToggleButton onClick={toggleVideo}>X</ToggleButton>
          <iframe
            width="100%"
            height="185"
            src="https://www.youtube.com/embed/FjEJ0yahkGw"
            title="Connect & Collaborate"
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <TileTitle>Connect & Collaborate</TileTitle>
        <TileSubtitle>Learn how to collaborate with others in your projects.</TileSubtitle>
        <VideoLink href="/knowledge-base/connect-collaborate" target="_blank">Learn More</VideoLink>
        <AIChatIcon onClick={toggleChat}>💬</AIChatIcon> {/* Trigger chat modal */}
      </Tile>


  {/* Tile 2 */}
      <Tile showVideo={showVideo}>
        <div className="video-container">
          <ToggleButton onClick={toggleVideo}>X</ToggleButton>
          <iframe
            width="100%"
            height="185"
            src="https://www.youtube.com/embed/FjEJ0yahkGw"
            title="Connect & Collaborate"
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <TileTitle>Connect & Collaborate</TileTitle>
        <TileSubtitle>Learn how to collaborate with others in your projects.</TileSubtitle>
        <VideoLink href="/knowledge-base/connect-collaborate" target="_blank">Learn More</VideoLink>
        <AIChatIcon onClick={toggleChat}>💬</AIChatIcon> {/* Trigger chat modal */}
      </Tile>


      {/* Chat Modal */}
      {showChat && (
        <ChatModal show={showChat}>
          <ChatHeader>AI Chat Support</ChatHeader>
          <ChatBody>
            <p>How can I assist you today?</p>
            {/* You can add more features here like chat history or input field */}
          </ChatBody>
          <ChatInput type="text" placeholder="Type a message..." />
        </ChatModal>
      )}
    </HowItWorksContainer>
  );
};

export default HowItWorks;
