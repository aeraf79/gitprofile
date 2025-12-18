import { useState } from 'react';
import { Github, AlertCircle, CheckCircle, User, ExternalLink, Info, Users, Book, Star } from 'lucide-react';
import './GitHubChecker.css';

export default function GitHubUsernameChecker() {
  const [username, setUsername] = useState('');
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);

  const checkGitHubUsername = async () => {
    if (!username.trim()) return;

    const cleanUsername = username.trim();
    setChecking(true);
    setResult(null);

    try {
      const response = await fetch(`https://api.github.com/users/${cleanUsername}`, {
        headers: {
          'Accept': 'application/vnd.github.v3+json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        
        setResult({
          status: 'exists',
          message: 'GitHub account found!',
          color: 'emerald',
          data: {
            username: data.login,
            name: data.name,
            bio: data.bio,
            avatar: data.avatar_url,
            publicRepos: data.public_repos,
            followers: data.followers,
            following: data.following,
            createdAt: new Date(data.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
            profileUrl: data.html_url,
            company: data.company,
            location: data.location,
            blog: data.blog,
            twitterUsername: data.twitter_username
          }
        });
      } else if (response.status === 404) {
        setResult({
          status: 'not_found',
          message: 'GitHub account not found',
          username: cleanUsername,
          color: 'amber'
        });
      } else if (response.status === 403) {
        setResult({
          status: 'error',
          message: 'Rate limit exceeded. Please wait a moment and try again.',
          color: 'red'
        });
      } else {
        setResult({
          status: 'error',
          message: 'An error occurred. Please try again.',
          color: 'red'
        });
      }
    } catch (error) {
      setResult({
        status: 'error',
        message: `Network error: ${error.message}`,
        color: 'red'
      });
    } finally {
      setChecking(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      checkGitHubUsername();
    }
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className="card">
          {/* Header */}
          <div className="header">
            <div className="icon-wrapper">
              <div className="icon-background">
                <Github className="header-icon" />
              </div>
            </div>
            <h1 className="title">GitHub Username Checker</h1>
            <p className="subtitle">
              Verify if a username exists on GitHub - 100% Free, No API Key Required!
            </p>
          </div>

          

          {/* Username Input */}
          <div className="input-section">
            <label className="input-label">Enter GitHub Username</label>
            <div className="input-wrapper">
              <div className="input-container">
                <User className="input-icon" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="e.g., torvalds, octocat"
                  className="input-field"
                />
              </div>
              <button
                onClick={checkGitHubUsername}
                disabled={!username.trim() || checking}
                className="check-button"
              >
                {checking ? 'Checking...' : 'Check'}
              </button>
            </div>
            <p className="input-hint">
              Try: torvalds, gvanrossum, octocat, github
            </p>
          </div>

          {/* Results */}
          {result && (
            <div className="animate-fadeIn">
              <div className={`result-box result-${result.color}`}>
                <div className="result-content">
                  {result.status === 'exists' ? (
                    <CheckCircle className={`result-icon icon-${result.color}`} />
                  ) : (
                    <AlertCircle className={`result-icon icon-${result.color}`} />
                  )}
                  
                  <div className="result-details">
                    <h3 className={`result-title title-${result.color}`}>
                      {result.status === 'exists' ? '✓ Account Found' : 
                       result.status === 'not_found' ? '✗ Account Not Found' : 
                       '⚠ Error'}
                    </h3>
                    <p className="result-message">{result.message}</p>
                    
                    {result.status === 'exists' && result.data && (
                      <div className="profile-section">
                        {/* Profile Card */}
                        <div className="profile-card">
                          <img 
                            src={result.data.avatar} 
                            alt={result.data.username}
                            className="profile-avatar"
                          />
                          <div className="profile-info">
                            <h4 className="profile-name">
                              {result.data.name || result.data.username}
                            </h4>
                            <p className="profile-username">@{result.data.username}</p>
                            {result.data.bio && (
                              <p className="profile-bio">{result.data.bio}</p>
                            )}
                          </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="stats-grid">
                          <div className="stat-card">
                            <Book className="stat-icon icon-blue" />
                            <p className="stat-number">{result.data.publicRepos}</p>
                            <p className="stat-label">Repositories</p>
                          </div>
                          <div className="stat-card">
                            <Users className="stat-icon icon-green" />
                            <p className="stat-number">{result.data.followers}</p>
                            <p className="stat-label">Followers</p>
                          </div>
                          <div className="stat-card">
                            <Star className="stat-icon icon-yellow" />
                            <p className="stat-number">{result.data.following}</p>
                            <p className="stat-label">Following</p>
                          </div>
                        </div>

                        {/* Additional Info */}
                        <div className="info-card">
                          {result.data.company && (
                            <p><strong>Company:</strong> {result.data.company}</p>
                          )}
                          {result.data.location && (
                            <p><strong>Location:</strong> {result.data.location}</p>
                          )}
                          {result.data.blog && (
                            <p>
                              <strong>Website:</strong>{' '}
                              <a 
                                href={result.data.blog.startsWith('http') ? result.data.blog : `https://${result.data.blog}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link"
                              >
                                {result.data.blog}
                              </a>
                            </p>
                          )}
                          {result.data.twitterUsername && (
                            <p>
                              <strong>Twitter:</strong>{' '}
                              <a 
                                href={`https://twitter.com/${result.data.twitterUsername}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link"
                              >
                                @{result.data.twitterUsername}
                              </a>
                            </p>
                          )}
                          <p><strong>Member Since:</strong> {result.data.createdAt}</p>
                        </div>

                        {/* Profile Link */}
                        <a
                          href={result.data.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="profile-link"
                        >
                          <Github className="link-icon" />
                          View GitHub Profile
                          <ExternalLink className="link-icon" />
                        </a>
                      </div>
                    )}

                    {result.status === 'not_found' && (
                      <div className="not-found-card">
                        <p className="not-found-text">
                          The username "<strong>{result.username}</strong>" is not registered on GitHub.
                        </p>
                        <p className="not-found-text">
                          This username may be available for registration or could have been deleted.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Info Footer */}
          <div className="footer">
            <p className="footer-text">
              <Info className="footer-icon" />
              Uses GitHub's public API - No authentication required - Free forever
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}