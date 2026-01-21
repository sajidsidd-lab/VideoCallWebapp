import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import React, { useRef } from 'react';
import { useParams } from 'react-router-dom';

function VideoRoom() {
  let { roomID } = useParams();
  const joinedRef = useRef(false); // ✅ track if already joined

  const myMeeting = (element) => {
    if (!element || joinedRef.current) return; // ✅ prevent repeat
    joinedRef.current = true;

    const appID = Number(import.meta.env.VITE_ZEGO_APP_ID);
    const serverSecret = import.meta.env.VITE_ZEGO_SERVER_SECRET;

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID,
      Date.now().toString(),
      "sajid raza"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    if (!zp) {
      console.error("Failed to create ZegoUIKitPrebuilt instance");
      return;
    }
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => console.log("Got media stream:", stream))
  .catch(err => console.error("Media access error:", err));
    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: 'copy link',
          url: `https://sajidvideocall.netlify.app/room/${roomID}`,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall,
          turnOnCameraWhenJoining: true,       // ✅ auto-enable camera
  turnOnMicrophoneWhenJoining: true,  
      },
    });
  };

  return <div ref={myMeeting} />;
}

export default VideoRoom;