// 拡張版データ：NPCごとに音声パラメータを追加（SpeechSynthesis利用）
window.GAME_DATA = {
  totalStages: 5,
  stages: [
    {
      id: 1,
      name: "マイホーム",
      sub: "家族や身近な人との会話を練習しよう。",
      npcs: [
        {
          id: "p1",
          name: "お母さん",
          sub: "優しく見守る人",
          color: "#fca5a5",
          voice: { lang: "ja-JP", pitch: 1.0, rate: 0.9, voiceName: null },
          dialog: {
            line: "今日は学校どうだった？",
            choices: [
              { text: "楽しかったよ！", score: 20, tag: "good" },
              { text: "まあまあかな", score: 10, tag: "ok" },
              { text: "話したくない", score: -5, tag: "poor" }
            ]
          }
        },
        {
          id: "p2",
          name: "弟",
          sub: "元気な子",
          color: "#93c5fd",
          voice: { lang: "ja-JP", pitch: 1.3, rate: 1.05, voiceName: null },
          dialog: {
            line: "ゲームしようよ！",
            choices: [
              { text: "あとでね、一緒にやろう", score: 15, tag: "good" },
              { text: "うん、いいよ", score: 10, tag: "ok" },
              { text: "邪魔しないで", score: -10, tag: "poor" }
            ]
          }
        },
        {
          id: "p3",
          name: "近所の人",
          sub: "挨拶する人",
          color: "#fde68a",
          voice: { lang: "ja-JP", pitch: 0.95, rate: 0.95, voiceName: null },
          dialog: {
            line: "こんにちは〜調子はどう？",
            choices: [
              { text: "こんにちは！元気です", score: 15, tag: "good" },
              { text: "最近忙しいんです", score: 8, tag: "ok" },
              { text: "無視する", score: -8, tag: "poor" }
            ]
          }
        }
      ]
    },
    {
      id: 2,
      name: "街並み",
      sub: "道行く人とのやりとりを練習。",
      npcs: [
        {
          id: "s1",
          name: "店員さん",
          sub: "レジの人",
          color: "#c7f9cc",
          voice: { lang: "ja-JP", pitch: 1.0, rate: 1.0, voiceName: null },
          dialog: {
            line: "袋はご利用ですか？",
            choices: [
              { text: "お願いします", score: 15, tag: "good" },
              { text: "いえ、大丈夫です", score: 10, tag: "ok" },
              { text: "勝手にして", score: -10, tag: "poor" }
            ]
          }
        },
        {
          id: "s2",
          name: "通行人",
          sub: "急いでいる人",
          color: "#fbcfe8",
          voice: { lang: "ja-JP", pitch: 1.05, rate: 1.05, voiceName: null },
          dialog: {
            line: "すみません、道を教えてください。",
            choices: [
              { text: "あっちです、気をつけて", score: 20, tag: "good" },
              { text: "わからない", score: 5, tag: "ok" },
              { text: "邪魔しないで", score: -10, tag: "poor" }
            ]
          }
        },
        {
          id: "s3",
          name: "ベンチの人",
          sub: "話し好き",
          color: "#fef3c7",
          voice: { lang: "ja-JP", pitch: 0.95, rate: 0.95, voiceName: null },
          dialog: {
            line: "最近はどう過ごしてる？",
            choices: [
              { text: "趣味に時間を使ってます", score: 15, tag: "good" },
              { text: "ぼちぼちです", score: 8, tag: "ok" },
              { text: "関係ないでしょ", score: -8, tag: "poor" }
            ]
          }
        }
      ]
    },
    {
      id: 3,
      name: "学校",
      sub: "友達や先生と話してみよう。",
      npcs: [
        {
          id: "c1",
          name: "友達A",
          sub: "よく話す相手",
          color: "#bae6fd",
          voice: { lang: "ja-JP", pitch: 1.15, rate: 1.05, voiceName: null },
          dialog: {
            line: "放課後、部活どうする？",
            choices: [
              { text: "行くよ、一緒にやろう", score: 20, tag: "good" },
              { text: "考え中", score: 8, tag: "ok" },
              { text: "一人がいい", score: -6, tag: "poor" }
            ]
          }
        },
        {
          id: "c2",
          name: "先生",
          sub: "相談しやすい",
          color: "#fdd6a5",
          voice: { lang: "ja-JP", pitch: 0.9, rate: 0.9, voiceName: null },
          dialog: {
            line: "成績のことで少し話せる？",
            choices: [
              { text: "お願いします、話します", score: 18, tag: "good" },
              { text: "忙しいです", score: 5, tag: "ok" },
              { text: "嫌です", score: -12, tag: "poor" }
            ]
          }
        },
        {
          id: "c3",
          name: "クラスメイト",
          sub: "照れ屋",
          color: "#e9d5ff",
          voice: { lang: "ja-JP", pitch: 1.05, rate: 1.0, voiceName: null },
          dialog: {
            line: "昨日の宿題わかった？",
            choices: [
              { text: "一緒に確認しよう", score: 15, tag: "good" },
              { text: "うん、なんとか", score: 8, tag: "ok" },
              { text: "知らない", score: -5, tag: "poor" }
            ]
          }
        }
      ]
    },
    {
      id: 4,
      name: "体育館",
      sub: "体を動かしながら交流してみよう。",
      npcs: [
        {
          id: "g1",
          name: "コーチ",
          sub: "指導的立場",
          color: "#bbf7d0",
          voice: { lang: "ja-JP", pitch: 0.92, rate: 0.95, voiceName: null },
          dialog: {
            line: "フォームを直した方がいいよ",
            choices: [
              { text: "ありがとうございます！やってみます", score: 18, tag: "good" },
              { text: "そうですか", score: 6, tag: "ok" },
              { text: "余計なお世話", score: -12, tag: "poor" }
            ]
          }
        },
        {
          id: "g2",
          name: "部員",
          sub: "仲間",
          color: "#ffd7ea",
          voice: { lang: "ja-JP", pitch: 1.05, rate: 1.05, voiceName: null },
          dialog: {
            line: "今日は対戦あるよ、行く？",
            choices: [
              { text: "行くよ！楽しみ", score: 20, tag: "good" },
              { text: "見てるだけ", score: 5, tag: "ok" },
              { text: "行かない", score: -8, tag: "poor" }
            ]
          }
        },
        {
          id: "g3",
          name: "保護者",
          sub: "応援してくれる",
          color: "#fef08a",
          voice: { lang: "ja-JP", pitch: 0.95, rate: 0.95, voiceName: null },
          dialog: {
            line: "がんばってね！",
            choices: [
              { text: "ありがとう！", score: 15, tag: "good" },
              { text: "はい", score: 6, tag: "ok" },
              { text: "うるさい", score: -10, tag: "poor" }
            ]
          }
        }
      ]
    },
    {
      id: 5,
      name: "職員室",
      sub: "ちょっと緊張する場面を練習。",
      npcs: [
        {
          id: "t1",
          name: "教頭先生",
          sub: "厳しめ",
          color: "#c7f9cc",
          voice: { lang: "ja-JP", pitch: 0.85, rate: 0.9, voiceName: null },
          dialog: {
            line: "進路について相談がある",
            choices: [
              { text: "お話聞かせてください", score: 20, tag: "good" },
              { text: "後でいいです", score: 5, tag: "ok" },
              { text: "関係ないです", score: -15, tag: "poor" }
            ]
          }
        },
        {
          id: "t2",
          name: "事務員",
          sub: "朗らか",
          color: "#fde68a",
          voice: { lang: "ja-JP", pitch: 1.0, rate: 1.0, voiceName: null },
          dialog: {
            line: "書類記入お願いします〜",
            choices: [
              { text: "わかりました", score: 15, tag: "good" },
              { text: "後でやります", score: 5, tag: "ok" },
              { text: "めんどくさい", score: -8, tag: "poor" }
            ]
          }
        },
        {
          id: "t3",
          name: "先輩",
          sub: "ちょっと怖い",
          color: "#fbcfe8",
          voice: { lang: "ja-JP", pitch: 0.98, rate: 0.95, voiceName: null },
          dialog: {
            line: "今日の部活、ちゃんと来たのか？",
            choices: [
              { text: "はい、来ました", score: 15, tag: "good" },
              { text: "途中で抜けた", score: 3, tag: "ok" },
              { text: "無視した", score: -12, tag: "poor" }
            ]
          }
        }
      ]
    }
  ]
};
