/* Four versions of labs/case/KitchenApi.java for the case suite of test-labs.mjs, made from the file
   of the kit: three wrong fixes and a right one. They live here, outside labs/, so that they do not
   travel in the lab ZIP; no lesson names them. writeFixes(dir) writes each one in its own folder. */
import fs from 'node:fs';
import path from 'node:path';

const FIELD = '  private static final Map<String, Ticket> known = new HashMap<>();\n\n';
const HEAD = '  static Ticket print(String event, String order) throws InterruptedException {\n';
// Checks and prints under one lock, remembering each ticket by the key given; before is what a
// repeated request gets.
const oneStep = (key, before) => `${FIELD}${HEAD}    synchronized (printed) {
      if (known.containsKey(${key})) {
        return ${before};
      }
      Thread.sleep(50);
      Ticket ticket = new Ticket(next++, event, order);
      printed.add(ticket);
      known.put(${key}, ticket);
      return ticket;
    }
  }

`;
const PRINT = {
  // The wrong identity: the second event of an order gets the ticket of the first one.
  byOrder: oneStep('order', 'known.get(order)'),
  // The right identity, but checking and printing are two separate moments.
  twoMoments: `${FIELD}${HEAD}    synchronized (printed) {
      Ticket before = known.get(event);
      if (before != null) {
        return before;
      }
    }
    Thread.sleep(50);
    synchronized (printed) {
      Ticket ticket = new Ticket(next++, event, order);
      printed.add(ticket);
      known.put(event, ticket);
      return ticket;
    }
  }

`,
  // One ticket per event, but the retry gets an error instead of its ticket.
  refuses: oneStep('event', 'null'),
  // One ticket per event, and the retry gets it again.
  good: oneStep('event', 'known.get(event)'),
};

function replaceOnce(text, from, to) {
  if (text.split(from).length !== 2) throw new Error('KitchenApi.java changed: expected once: ' + from);
  return text.replace(from, () => to);
}

export function writeFixes(kitFile, dir) {
  const base = fs.readFileSync(kitFile, 'utf8');
  const start = base.indexOf('  /** Prints a ticket.');
  const end = base.indexOf('  static String list()');
  if (start < 0 || end < start) throw new Error('KitchenApi.java changed: print() not found');
  const folders = {};
  for (const [name, print] of Object.entries(PRINT)) {
    let text = base.slice(0, start) + print + base.slice(end);
    text = replaceOnce(text, '      printed.clear();\n', '      printed.clear();\n      known.clear();\n');
    if (name === 'refuses') {
      const ask = '          Ticket ticket = print(q.get("event"), q.get("order"));\n';
      text = replaceOnce(text, ask, ask + '          if (ticket == null) {\n            answer(exchange, 409, "already printed\\n");\n            return;\n          }\n');
    }
    folders[name] = path.join(dir, name);
    fs.mkdirSync(folders[name], { recursive: true });
    fs.writeFileSync(path.join(folders[name], 'KitchenApi.java'), text);
  }
  return folders;
}
