import { useState } from "react";
import { auth } from "./firebase"; // Login.jsx에서 getAuth() 직접 호출하지 말고, firebase.js에서 export한 auth 가져오기
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export default function Login() {
  const [user, setUser] = useState(null); //로그인 정보 저장
  const provider = new GoogleAuthProvider();

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (err) {
      console.error("로그인 실패:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>로그인 페이지</h2>
      {user ? (
        <div>
          <p>환영합니다, {user.displayName}님!</p>
        </div>
      ) : (
        <button onClick={googleLogin}>Google Login</button>
      )}
    </div>
  );
}
