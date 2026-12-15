/** Opt-in storyboards only; never mistaken for a real account count. */
export function messagePreview(query: URLSearchParams): 'unread' | 'busy' | null {
  const mode = query.get('messagePreview');
  return mode === 'unread' || mode === 'busy' ? mode : null;
}
export const MESSAGE_PREVIEW = {
  tr: ['Üç yeni mesajın var.','Bugün mesaj kutun epey hareketli. Okunmamış üç mesajın var.','Örnek veri · NextMessage geliştirilecektir','Deneme konuşması','Kurgusal mesaj. Kurum hesabına bağlı değil.'],
  en: ['You have three new messages.','Your inbox has been busy today. Three messages are still unread.','Sample data · NextMessage is planned','Sample conversation','Fictional message. Not connected to your institution.'],
  de: ['Du hast drei neue Nachrichten.','Heute war in deinem Postfach viel los. Drei Nachrichten sind noch ungelesen.','Beispieldaten · NextMessage ist geplant','Beispielgespräch','Fiktive Nachricht. Nicht mit deiner Einrichtung verbunden.'],
  ar: ['لديك ثلاث رسائل جديدة.','كان صندوق الوارد نشطًا اليوم. لا تزال ثلاث رسائل غير مقروءة.','بيانات تجريبية · سيُطوَّر NextMessage','محادثة تجريبية','رسالة خيالية. غير متصلة بمؤسستك.'],
  ku: ['Sê peyamên nû ji te re hene.','Îro sindoqa te gelek çalak bû. Sê peyam hîn nexwendî ne.','Daneyên mînak · NextMessage dê were pêşxistin','Axaftina mînak','Peyameke xeyalî. Bi saziya te ve ne girêdayî ye.'],
  es: ['Tienes tres mensajes nuevos.','Hoy tu bandeja ha estado activa. Aún tienes tres mensajes sin leer.','Datos de ejemplo · NextMessage está previsto','Conversación de ejemplo','Mensaje ficticio. No está conectado a tu institución.'],
  ja: ['新しいメッセージが3件あります。','今日は受信トレイがにぎやかです。未読が3件あります。','サンプルデータ · NextMessage は開発予定','サンプルの会話','架空のメッセージです。所属機関には接続されていません。'],
  'zh-CN': ['你有三条新消息。','今天收件箱很热闹，还有三条未读消息。','示例数据 · NextMessage 待开发','示例对话','虚构消息，未连接到你的机构。'],
} as const;
