import { useState } from 'react'

// ── Button ──────────────────────────────────────────────
export function Btn({ children, variant = 'primary', loading, fullWidth, ...props }) {
  const styles = {
    primary: {
      background: 'var(--accent)',
      color: '#0a0a0f',
      border: 'none',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text)',
      border: '1px solid var(--border)',
    },
    danger: {
      background: 'transparent',
      color: '#ff6b6b',
      border: '1px solid rgba(255,107,107,0.3)',
    }
  }

  return (
    <button
      style={{
        ...styles[variant],
        padding: '10px 20px',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '14px',
        letterSpacing: '0.02em',
        transition: 'all 0.2s ease',
        width: fullWidth ? '100%' : 'auto',
        opacity: loading ? 0.7 : 1,
        cursor: loading ? 'wait' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
      }}
      disabled={loading}
      {...props}
    >
      {loading && <Spinner size={14} />}
      {children}
    </button>
  )
}

// ── Input ────────────────────────────────────────────────
export function Input({ label, error, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          {label}
        </label>
      )}
      <input
        style={{
          background: 'var(--surface-2)',
          border: `1px solid ${error ? 'rgba(255,107,107,0.5)' : 'var(--border)'}`,
          borderRadius: 'var(--radius-sm)',
          padding: '10px 14px',
          color: 'var(--text)',
          fontSize: '14px',
          transition: 'border-color 0.2s',
          width: '100%',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = error ? 'rgba(255,107,107,0.5)' : 'var(--border)'}
        {...props}
      />
      {error && <span style={{ fontSize: '12px', color: '#ff6b6b' }}>{error}</span>}
    </div>
  )
}

// ── Select ───────────────────────────────────────────────
export function Select({ label, children, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          {label}
        </label>
      )}
      <select
        style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          padding: '10px 14px',
          color: 'var(--text)',
          fontSize: '14px',
          width: '100%',
          cursor: 'pointer',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}

// ── Card ─────────────────────────────────────────────────
export function Card({ children, style, glow }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '24px',
      boxShadow: glow ? 'var(--shadow-accent)' : 'none',
      transition: 'border-color 0.2s, box-shadow 0.2s',
      ...style
    }}>
      {children}
    </div>
  )
}

// ── Spinner ──────────────────────────────────────────────
export function Spinner({ size = 20 }) {
  return (
    <div style={{
      width: size,
      height: size,
      border: `2px solid var(--text-subtle)`,
      borderTop: `2px solid var(--accent)`,
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      flexShrink: 0,
    }} />
  )
}

// ── Badge ────────────────────────────────────────────────
export function Badge({ children, color = 'accent' }) {
  const colors = {
    accent: { bg: 'var(--accent-dim)', text: 'var(--accent)', border: 'rgba(200,245,90,0.2)' },
    muted: { bg: 'rgba(255,255,255,0.05)', text: 'var(--text-muted)', border: 'var(--border)' },
    blue: { bg: 'rgba(100,160,255,0.12)', text: '#6aa0ff', border: 'rgba(100,160,255,0.2)' },
  }
  const c = colors[color] || colors.muted
  return (
    <span style={{
      background: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      borderRadius: '6px',
      padding: '2px 8px',
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      fontFamily: 'var(--font-display)',
    }}>
      {children}
    </span>
  )
}

// ── Toast ────────────────────────────────────────────────
export function Toast({ message, type = 'success', onClose }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: type === 'error' ? '#1a0f0f' : '#0f1a0f',
      border: `1px solid ${type === 'error' ? 'rgba(255,107,107,0.4)' : 'rgba(200,245,90,0.3)'}`,
      borderRadius: 'var(--radius)',
      padding: '14px 20px',
      color: type === 'error' ? '#ff9999' : 'var(--accent)',
      fontSize: '14px',
      zIndex: 9999,
      animation: 'fadeUp 0.3s ease',
      boxShadow: 'var(--shadow)',
      maxWidth: '320px',
    }}>
      {message}
    </div>
  )
}

// ── Empty State ──────────────────────────────────────────
export function Empty({ icon, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
      <div style={{ fontSize: '40px', marginBottom: '12px', opacity: 0.4 }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--text)', marginBottom: '6px' }}>{title}</div>
      <div style={{ fontSize: '14px' }}>{subtitle}</div>
    </div>
  )
}
