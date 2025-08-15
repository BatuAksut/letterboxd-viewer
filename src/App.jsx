import { useState } from "react";
import { Search, Star, StarHalf, ExternalLink, Calendar, User } from "lucide-react";


export default function App() {
  const [username, setUsername] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function fetchLast() {
  if (!username) return;
  setLoading(true);
  setErr("");
  setData(null);
  
  try {
    const res = await fetch(`/api/last-rating?username=${encodeURIComponent(username)}`);
    
    // Debug bilgileri
    console.log('Response status:', res.status);
    console.log('Response ok:', res.ok);
    
    // Raw text'i oku
    const text = await res.text();
    console.log('Response text:', text);
    console.log('Text length:', text.length);
    
    // Boş response kontrolü
    if (!text || text.trim() === '') {
      throw new Error('Sunucudan boş yanıt geldi');
    }
    
    // JSON parse et
    let json;
    try {
      json = JSON.parse(text);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      throw new Error(`Geçersiz JSON yanıtı: ${text.substring(0, 100)}`);
    }
    
    if (!res.ok) throw new Error(json?.error || "İstek başarısız");
    setData(json);
    
  } catch (e) {
    console.error('Full error:', e);
    setErr(e.message);
  } finally {
    setLoading(false);
  }
}

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchLast();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '500px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            backgroundClip: 'text',
          }}>
            🎬
          </div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            Letterboxd Son Oylaman
          </h1>
          <p style={{
            color: '#6b7280',
            fontSize: '16px',
            lineHeight: '1.5'
          }}>
            Kullanıcı adını yaz, son oyladığın filmi keşfet.
          </p>
        </div>

        {/* Search Input */}
        <div style={{
          position: 'relative',
          marginBottom: '24px'
        }}>
          <div style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 1
          }}>
            <User className="w-5 h-5 text-gray-400" />
          </div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="letterboxd kullanıcı adın (örn. batuaksut)"
            style={{
              width: '100%',
              padding: '16px 16px 16px 48px',
              fontSize: '16px',
              border: '2px solid #e5e7eb',
              borderRadius: '16px',
              outline: 'none',
              transition: 'all 0.2s ease',
              background: '#fff'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#667eea';
              e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Search Button */}
        <button
          onClick={fetchLast}
          disabled={!username || loading}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '16px',
            border: 'none',
            cursor: !username || loading ? 'not-allowed' : 'pointer',
            background: !username || loading 
              ? '#e5e7eb' 
              : 'linear-gradient(135deg, #667eea, #764ba2)',
            color: !username || loading ? '#9ca3af' : '#fff',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginBottom: '24px'
          }}
          onMouseEnter={(e) => {
            if (!username || loading) return;
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 10px 25px -3px rgba(102, 126, 234, 0.3)';
          }}
          onMouseLeave={(e) => {
            if (!username || loading) return;
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          {loading ? (
            <>
              <div style={{
                width: '20px',
                height: '20px',
                border: '2px solid transparent',
                borderTop: '2px solid currentColor',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              Yükleniyor...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Getir
            </>
          )}
        </button>

        {/* Error Message */}
        {err && (
          <div style={{
            padding: '16px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '12px',
            color: '#dc2626',
            marginBottom: '24px',
            fontSize: '14px'
          }}>
            ⚠️ {err}
          </div>
        )}

        {/* Results */}
        {data && (
          <div style={{
            background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
            borderRadius: '20px',
            padding: '32px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            animation: 'slideIn 0.3s ease-out'
          }}>
            {/* Movie Title */}
            <h2 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '16px',
              lineHeight: '1.3'
            }}>
              {data.film}
            </h2>

            {/* Rating */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
              padding: '16px',
              backgroundColor: '#fff',
              borderRadius: '12px',
              border: '1px solid #e5e7eb'
            }}>
              <span style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Puanın:
              </span>
              <span style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#667eea'
              }}>
                {data.rating != null ? `${data.rating}/5` : "Bulunamadı"}
              </span>
       
            </div>

            {/* Links and Date */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {data.link && (
                <a 
                  href={data.link} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#667eea',
                    textDecoration: 'none',
                    fontSize: '16px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#4f46e5';
                    e.target.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#667eea';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Letterboxd sayfasına git
                </a>
              )}

              {data.publishedAt && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <Calendar className="w-4 h-4" />
                  {new Date(data.publishedAt).toLocaleString('tr-TR')}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes slideIn {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
      `}</style>
    </div>
  );
}