'use client';

import { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Snackbar,
  Alert,
  Box,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useRouter } from 'next/navigation';
import { apiFetch, errorHandling, getApiUrl } from '@/lib/apiFetch';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash) {
        const params = new URLSearchParams(hash.substring(1));
        const errorParam = params.get('error');
        const errorDescription = params.get('error_description');
        if (errorParam) {
          return errorDescription || errorParam;
        }
      }
    }
    return '';
  });

  useEffect(() => {
    (async () => {
      if (localStorage.getItem('user_session')) {
        router.push('/memos');
        return;
      }
      const sessionData = Object.fromEntries(
        new URLSearchParams(window.location.hash.substring(1))
      );
      const accessToken = sessionData?.access_token;
      if (!accessToken) return;
      const userData = await apiFetch('/api/auth/user', {}, accessToken);
      if (userData.email) sessionData.user = userData;
      localStorage.setItem('user_session', JSON.stringify(sessionData));
      router.push('/memos');
    })();
  }, [router]);

  const login = async () => {
    await errorHandling(async () => {
      const json = await apiFetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!json.access_token || !json.refresh_token) {
        throw new Error('トークンが取得できませんでした.');
      }
      localStorage.setItem('user_session', JSON.stringify(json));
      router.push('/memos');
    }, setError);
  };

  const register = async () => {
    await errorHandling(async () => {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setSuccessMessage(
        '登録リクエストを送信しました。Supabaseから確認メールが届いているか確認してください。'
      );
    }, setError);
  };

  const loginGithub = () => {
  window.location.href = getApiUrl('/api/auth/oauth2/github');
};


  return (
    <div 
      className="w-full min-h-screen flex items-center justify-center px-4"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 背景のアニメーション要素 */}
<Box
  sx={{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(255,255,255,0.03) 2px,
        rgba(255,255,255,0.03) 4px
      )
    `,
    pointerEvents: 'none',
  }}
/>

<Card 
  className="w-full max-w-md shadow-2xl"
  sx={{
    background: 'rgba(255, 192, 203, 0.95)',
    border: '4px solid #ff69b4',
    borderRadius: '24px',
    position: 'relative',
    boxShadow: '0 0 30px rgba(255, 105, 180, 0.5)',
  }}
>
  <CardContent sx={{ p: 4 }}>
    {/* タイトル */}
    <Box
      sx={{
        textAlign: 'center',
        mb: 3,
        position: 'relative',
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontFamily: '"Comic Sans MS", cursive, sans-serif',
          fontWeight: 'bold',
          color: '#ff1493',
          textShadow: '3px 3px 0px #ffb6c1, 6px 6px 0px rgba(0,0,0,0.2)',
          mb: 1,
          fontSize: { xs: '1.3rem', sm: '1.6rem' },
        }}
      >
        🐷 谷口応用やらない 🐷
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: '#ff69b4',
          fontFamily: '"Comic Sans MS", cursive',
          fontSize: '0.9rem',
          textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
        }}
      >
        ぶひぶひログイン ☆彡
      </Typography>
    </Box>

    {/* 入力フィールド */}
    <Box sx={{ mb: 2 }}>
      <TextField
        label="メールアドレス 🐽"
        fullWidth
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{
          mb: 2,
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            color: '#ff1493',
            border: '3px solid #ff69b4',
            borderRadius: '16px',
            fontFamily: '"Comic Sans MS", cursive',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderColor: '#ff1493',
            },
            '&.Mui-focused': {
              backgroundColor: 'rgba(255, 255, 255, 1)',
              borderColor: '#ff1493',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#ff69b4',
            fontFamily: '"Comic Sans MS", cursive',
            fontWeight: 'bold',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#ff1493',
          },
        }}
      />

      <TextField
        label="パスワード 🔐"
        fullWidth
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            color: '#ff1493',
            border: '3px solid #ff69b4',
            borderRadius: '16px',
            fontFamily: '"Comic Sans MS", cursive',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderColor: '#ff1493',
            },
            '&.Mui-focused': {
              backgroundColor: 'rgba(255, 255, 255, 1)',
              borderColor: '#ff1493',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#ff69b4',
            fontFamily: '"Comic Sans MS", cursive',
            fontWeight: 'bold',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#ff1493',
          },
        }}
      />
    </Box>

    {/* ボタン群 */}
    <Button
      variant="contained"
      fullWidth
      onClick={login}
      sx={{
        mb: 2,
        py: 1.5,
        fontSize: '1.1rem',
        fontWeight: 'bold',
        fontFamily: '"Comic Sans MS", cursive',
        background: 'linear-gradient(45deg, #ff69b4 30%, #ff1493 90%)',
        border: '3px solid #fff',
        borderRadius: '20px',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
        '&:hover': {
          background: 'linear-gradient(45deg, #ff1493 30%, #ff69b4 90%)',
          transform: 'translateY(-3px) scale(1.02)',
          boxShadow: '0 6px 12px rgba(255, 105, 180, 0.4)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      }}
    >
      🐷 ログイン ぶひ
    </Button>

    <Button
      variant="contained"
      fullWidth
      onClick={register}
      sx={{
        mb: 2,
        py: 1.5,
        fontSize: '1.1rem',
        fontWeight: 'bold',
        fontFamily: '"Comic Sans MS", cursive',
        background: 'linear-gradient(45deg, #ffb6c1 30%, #ff69b4 90%)',
        border: '3px solid #fff',
        borderRadius: '20px',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
        '&:hover': {
          background: 'linear-gradient(45deg, #ff69b4 30%, #ffb6c1 90%)',
          transform: 'translateY(-3px) scale(1.02)',
          boxShadow: '0 6px 12px rgba(255, 182, 193, 0.4)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      }}
    >
      ✨ 新規登録 ぶひ
    </Button>

    <Button
      variant="contained"
      fullWidth
      onClick={loginGithub}
      sx={{
        py: 1.5,
        fontSize: '1.1rem',
        fontWeight: 'bold',
        fontFamily: '"Comic Sans MS", cursive',
        background: 'linear-gradient(45deg, #ff69b4 30%, #c71585 90%)',
        border: '3px solid #fff',
        borderRadius: '20px',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
        '&:hover': {
          background: 'linear-gradient(45deg, #c71585 30%, #ff69b4 90%)',
          transform: 'translateY(-3px) scale(1.02)',
          boxShadow: '0 6px 12px rgba(199, 21, 133, 0.4)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      }}
    >
      <GitHubIcon sx={{ mr: 1 }} />
      🐷 GitHub ぶひログイン
    </Button>

    {/* 装飾的なボーダー */}
    <Box
      sx={{
        mt: 3,
        pt: 2,
        borderTop: '3px dotted #ff69b4',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: '#ff1493',
          fontFamily: '"Comic Sans MS", cursive',
          fontSize: '0.8rem',
          fontWeight: 'bold',
        }}
      >
        🐷 ぶひぶひ豚さんワールドへようこそ 🐷
      </Typography>
    </Box>
  </CardContent>
</Card>

{/* 通知 */}
<Snackbar
  open={!!error}
  autoHideDuration={6000}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
  onClose={() => setError('')}
>
  <Alert 
    onClose={() => setError('')} 
    severity="error"
    sx={{
      background: 'linear-gradient(45deg, #ff6b6b 30%, #ff1493 90%)',
      color: '#fff',
      border: '3px solid #fff',
      fontFamily: '"Comic Sans MS", cursive',
      fontSize: '1rem',
      fontWeight: 'bold',
      borderRadius: '12px',
    }}
  >
    🐷💔 {error}
  </Alert>
</Snackbar>
<Snackbar
  open={!!successMessage}
  autoHideDuration={6000}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
  onClose={() => setSuccessMessage('')}
>
  <Alert 
    onClose={() => setSuccessMessage('')} 
    severity="success"
    sx={{
      background: 'linear-gradient(45deg, #ffb6c1 30%, #ff69b4 90%)',
      color: '#fff',
      border: '3px solid #fff',
      fontFamily: '"Comic Sans MS", cursive',
      fontSize: '1rem',
      fontWeight: 'bold',
      borderRadius: '12px',
    }}
  >
    🐷💕 {successMessage}
  </Alert>
</Snackbar>    </div>
  );
}