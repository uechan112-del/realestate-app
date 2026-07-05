# 不動産管理Webアプリ

Supabase認証機能付きの不動産管理Webアプリ（React + Vite）。

## セットアップ

```bash
npm install
```

`.env` ファイルにSupabaseのProject URLとPublishable keyを設定してください（`.env.example` を参照）。

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb-publishable-xxxxxxxx
```

`.env` は `.gitignore` に含まれているためコミットされません。

## 開発サーバー起動

```bash
npm run dev
```

## 機能

- メールアドレス＋パスワードでの会員登録・ログイン（Supabase Auth）
- 未ログイン時は `/login` にリダイレクト
- ログイン後は物件一覧画面（ダミーデータ）を表示
- ログアウトボタン

## 構成

- `src/lib/supabaseClient.js` : Supabaseクライアントの初期化
- `src/contexts/AuthContext.jsx` : 認証状態の管理（ログイン・登録・ログアウト）
- `src/components/ProtectedRoute.jsx` : 未ログイン時のリダイレクト処理
- `src/pages/Login.jsx` / `src/pages/SignUp.jsx` : ログイン・会員登録フォーム
- `src/pages/Properties.jsx` : 物件一覧（カード形式・ダミーデータ）
