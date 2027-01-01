const html = await (await fetch('http://localhost:3001/migrate-to-australia/temporary-graduate-visa-subclass-485')).text();
const pushes = [...html.matchAll(/self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)/g)].map((m) =>
  JSON.parse(`"${m[1]}"`),
);
const flight = pushes.join('');
console.log('visa decoded flight KB', (flight.length / 1024).toFixed(1));
console.log('article html in flight', flight.includes('v-art') || flight.includes('at-a-glance'));
console.log('at-a-glance idx', flight.indexOf('at-a-glance'));
console.log('from at-a-glance KB', ((flight.length - flight.indexOf('at-a-glance')) / 1024).toFixed(1));
console.log('v-hero idx', flight.indexOf('v-hero'));
console.log('v-toc idx', flight.indexOf('v-toc'));
console.log('v-side idx', flight.indexOf('v-side'));
console.log('article html length', (html.match(/<article class="v-art">([\s\S]*?)<\/article>/)?.[1] ?? '').length);

const tas = await (await fetch('http://localhost:3001/migrate-to-australia/tasmania-state-nomination')).text();
console.log('tasmania status has v-art', tas.includes('class="v-art"'));
console.log('tasmania has why or process', /Our process|Why choose/i.test(tas));
console.log('tasmania buttons', tas.includes('btn btn-primary') || tas.includes('Book a Consultation'));
const tasArt = tas.match(/<article class="v-art">([\s\S]*?)<\/article>/)?.[1] ?? '';
console.log('tasmania article KB', (tasArt.length / 1024).toFixed(1));
console.log('tasmania h2', (tasArt.match(/<h2/g) || []).length);
