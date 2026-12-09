(() => {
  const map = document.querySelector('#atlas-map');
  const terrain = map.querySelector('.atlas-terrain');
  const markers = map.querySelector('.atlas-markers');
  const places = document.querySelector('#atlas-place');
  const coordinates = document.querySelector('.atlas-coordinates');
  const width = Number(terrain.getAttribute("width"));
  const height = Number(terrain.getAttribute("height"));
  const pointers = new Map();
  let scale = 1;
  let fitScale = 1;
  let x = width / 2;
  let y = height / 2;
  let fitted = true;
  let selected = '';

  const pins = Array.from(places.options).slice(1).map(option => {
    const pin = document.createElement('div');
    const label = document.createElement('span');
    pin.className = 'atlas-pin';
    label.textContent = option.text;
    pin.append(label);
    markers.append(pin);
    return { id: option.value, x: Number(option.dataset.x), y: Number(option.dataset.y), pin, label };
  });

  function constrain(value, mapLength, viewportLength) {
    const half = viewportLength / (2 * scale);
    return half * 2 >= mapLength ? mapLength / 2 : Math.max(half, Math.min(mapLength - half, value));
  }

  function draw() {
    const w = map.clientWidth;
    const h = map.clientHeight;
    x = constrain(x, width, w);
    y = constrain(y, height, h);
    const left = w / 2 - x * scale;
    const top = h / 2 - y * scale;
    terrain.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + scale + ')';
    const occupied = [];
    const ordered = selected
      ? [...pins.filter(place => place.id === selected), ...pins.filter(place => place.id !== selected)]
      : pins;
    for (const place of ordered) {
      const px = left + place.x * scale;
      const py = top + place.y * scale;
      place.pin.classList.toggle('is-selected', place.id === selected);
      place.pin.hidden = false;
      const half = place.label.offsetWidth / 2;
      const b = { left: px - half - 3, right: px + half + 3, top: py - 30, bottom: py + 2 };
      const obscured = occupied.some(a => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top);
      place.pin.hidden = obscured || b.left < 0 || b.right > w || b.top < 0 || b.bottom > h;
      if (!place.pin.hidden) {
        place.pin.style.left = px + 'px';
        place.pin.style.top = py + 'px';
        occupied.push(b);
      }
    }
  }

  function fit() {
    fitted = true;
    selected = places.value = '';
    x = width / 2;
    y = height / 2;
    scale = fitScale;
    draw();
  }

  function zoom(factor, before, after = before) {
    const cx = map.clientWidth / 2;
    const cy = map.clientHeight / 2;
    const targetX = x + (before[0] - cx) / scale;
    const targetY = y + (before[1] - cy) / scale;
    scale = Math.max(fitScale, Math.min(3, scale * factor));
    x = targetX - (after[0] - cx) / scale;
    y = targetY - (after[1] - cy) / scale;
    fitted = false;
    draw();
  }

  function center() {
    return [map.clientWidth / 2, map.clientHeight / 2];
  }

  function local(event) {
    const rect = map.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  function gesture() {
    const [a, b] = pointers.values();
    if (!b) return { point: a, distance: 1 };
    return {
      point: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      distance: Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]))
    };
  }

  map.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    pointers.set(event.pointerId, local(event));
    map.setPointerCapture(event.pointerId);
    map.classList.add('is-dragging');
  });
  map.addEventListener('pointermove', event => {
    const point = local(event);
    if (pointers.has(event.pointerId)) {
      const previous = gesture();
      pointers.set(event.pointerId, point);
      const current = gesture();
      zoom(current.distance / previous.distance, previous.point, current.point);
    }
    const [cx, cy] = center();
    const px = Math.floor(x + (point[0] - cx) / scale);
    const py = Math.floor(y + (point[1] - cy) / scale);
    coordinates.value = px >= 0 && px < width && py >= 0 && py < height ? px + ', ' + py : '';
  });
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    map.addEventListener(eventName, event => {
      pointers.delete(event.pointerId);
      if (!pointers.size) map.classList.remove('is-dragging');
    });
  }
  map.addEventListener('pointerleave', () => { coordinates.value = ''; });
  map.addEventListener('wheel', event => {
    event.preventDefault();
    zoom(event.deltaY > 0 ? 1 / 1.25 : 1.25, local(event));
  }, { passive: false });
  map.addEventListener('keydown', event => {
    const [cx, cy] = center();
    const scroll = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] };
    const shift = scroll[event.key];
    if (shift) zoom(1, [cx + shift[0], cy + shift[1]], [cx, cy]);
    else if (event.key === '+' || event.key === '=') zoom(1.35, [cx, cy]);
    else if (event.key === '-') zoom(1 / 1.35, [cx, cy]);
    else if (event.key === 'Home') fit();
    else return;
    event.preventDefault();
  });
  for (const button of document.querySelectorAll('.atlas-tools button')) {
    button.addEventListener('click', () => {
      if (button.dataset.zoom === 'fit') fit();
      else zoom(button.dataset.zoom === 'in' ? 1.5 : 1 / 1.5, center());
    });
  }
  places.addEventListener('change', () => {
    const place = pins.find(pin => pin.id === places.value);
    if (!place) { fit(); return; }
    selected = place.id;
    fitted = false;
    scale = Math.max(.8, fitScale);
    x = place.x;
    y = place.y;
    draw();
  });

  map.classList.add('is-ready');
  new ResizeObserver(() => {
    fitScale = Math.min(map.clientWidth / width, map.clientHeight / height);
    if (fitted) fit();
    else {
      scale = Math.max(fitScale, scale);
      draw();
    }
  }).observe(map);
})();

