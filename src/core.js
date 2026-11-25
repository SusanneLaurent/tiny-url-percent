const RESERVED = {
  path: new Set('!$&\'()*+,;=:@/'.split('')),
  query: new Set('!$&\'()*+,;=:@/?'.split('')),
  fragment: new Set('!$&\'()*+,;=:@/?'.split('')),
};

const UNRESERVED = /^[A-Za-z0-9\-._~]$/;

function utf8Encode(str) {
  const bytes = new TextEncoder().encode(str);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += '%' + bytes[i].toString(16).toUpperCase().padStart(2, '0');
  }
  return out;
}

function encodeComponent(component, reservedSet) {
  let out = '';
  for (const ch of component) {
    if (UNRESERVED.test(ch)) {
      out += ch;
    } else if (reservedSet.has(ch)) {
      out += ch;
    } else {
      out += utf8Encode(ch);
    }
  }
  return out;
}

function encodePath(component) {
  return encodeComponent(component, RESERVED.path);
}

function encodeQuery(component) {
  return encodeComponent(component, RESERVED.query);
}

function encodeFragment(component) {
  return encodeComponent(component, RESERVED.fragment);
}

export { encodePath, encodeQuery, encodeFragment };
