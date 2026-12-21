// Every recipe in the café's recipe book. These are home-kitchen starting
// points: swap in the family versions whenever you like.
// spices: used by the spice shelf to find related recipes.
import { COOKIES } from '../../../src/data/cookies'

const cookie = (id, extra) => ({ ...COOKIES.find((c) => c.id === id), kind: 'cookie', ...extra })

const COOKIE_BASE = {
  makes: '12 cookies', time: '20 min + 1 hour chilling', oven: '180°C (160°C fan)',
}

export const COOKIE_RECIPES = [
  cookie('classic', {
    ...COOKIE_BASE, spices: ['vanilla', 'salt'],
    ingredients: ['125 g butter, browned and cooled', '100 g light brown sugar', '75 g caster sugar', '1 egg + 1 yolk', '1 tsp vanilla', '200 g plain flour', '½ tsp bicarbonate of soda', '½ tsp salt', '180 g dark chocolate, chopped', 'Flaky salt to finish'],
    method: ['Brown the butter until it smells nutty, then let it cool for 10 minutes.', 'Whisk in both sugars, then the egg, yolk and vanilla until glossy.', 'Fold in flour, bicarb and salt, then the chocolate.', 'Chill the dough for an hour, then roll into 12 balls.', 'Bake 11–12 minutes until the edges are golden. Sprinkle with flaky salt while warm.'],
    note: 'Brown butter is the secret. Don\'t rush it.',
  }),
  cookie('double', {
    ...COOKIE_BASE, spices: ['vanilla', 'coffee'],
    ingredients: ['125 g butter, melted', '150 g dark brown sugar', '50 g caster sugar', '1 egg', '1 tsp vanilla', '170 g plain flour', '40 g cocoa powder', '½ tsp bicarbonate of soda', '¼ tsp instant coffee', '100 g milk chocolate + 100 g dark chocolate, chopped'],
    method: ['Whisk the melted butter with both sugars until smooth.', 'Beat in the egg and vanilla.', 'Sift in flour, cocoa, bicarb and coffee, then fold through the chocolate.', 'Chill 1 hour, scoop and bake 10–11 minutes. They will look underdone: that is right.'],
    note: 'A pinch of coffee makes the chocolate taste deeper, not of coffee.',
  }),
  cookie('redvelvet', {
    ...COOKIE_BASE, spices: ['vanilla'],
    ingredients: ['115 g butter, soft', '150 g caster sugar', '1 egg', '1 tbsp buttermilk', '1 tsp vanilla', 'Red food colouring', '190 g plain flour', '2 tbsp cocoa powder', '½ tsp bicarbonate of soda', '150 g white chocolate chips'],
    method: ['Cream the butter and sugar until pale.', 'Beat in egg, buttermilk, vanilla and colouring.', 'Fold in flour, cocoa and bicarb, then the white chocolate.', 'Chill 30 minutes and bake 10 minutes.'],
    note: 'Pull them out while still soft in the middle.',
  }),
  cookie('lotus', {
    ...COOKIE_BASE, spices: ['cinnamon', 'ginger'],
    ingredients: ['115 g butter, soft', '120 g light brown sugar', '50 g caster sugar', '1 egg', '220 g plain flour', '1 tsp cinnamon', '½ tsp ground ginger', '½ tsp bicarbonate of soda', '12 tsp Biscoff spread, frozen in spoonfuls', 'Crushed Lotus biscuits'],
    method: ['Cream butter and sugars, then beat in the egg.', 'Fold in flour, spices and bicarb.', 'Wrap each dough ball around a frozen spoonful of Biscoff.', 'Roll in crushed biscuits and bake 11 minutes.'],
    note: 'Freezing the spread first stops it leaking out.',
  }),
  cookie('pistachio', {
    ...COOKIE_BASE, spices: ['cardamom', 'rose'],
    ingredients: ['115 g butter, soft', '100 g light brown sugar', '60 g caster sugar', '1 egg', '½ tsp ground cardamom', '200 g plain flour', '½ tsp baking powder', '80 g pistachios, chopped', '120 g white chocolate', 'A few drops rose water (optional)'],
    method: ['Cream butter, sugars and cardamom.', 'Beat in the egg and rose water.', 'Fold in flour and baking powder, then pistachios and white chocolate.', 'Bake 11 minutes and top with extra pistachio.'],
    note: 'Cardamom and pistachio, like Eid at Teta\'s house.',
  }),
  cookie('caramel', {
    ...COOKIE_BASE, spices: ['vanilla', 'salt'],
    ingredients: ['125 g butter, soft', '160 g dark brown sugar', '1 egg', '1 tsp vanilla', '210 g plain flour', '½ tsp bicarbonate of soda', '12 soft caramels or dulce de leche', 'Flaky salt'],
    method: ['Cream butter and sugar, beat in the egg and vanilla.', 'Fold in flour and bicarb.', 'Press a caramel into the middle of each ball and seal.', 'Bake 11 minutes and finish with flaky salt.'],
    note: 'Let them rest 10 minutes so the caramel sets.',
  }),
  cookie('kinder', {
    ...COOKIE_BASE, spices: ['vanilla'],
    ingredients: ['115 g butter, soft', '100 g light brown sugar', '60 g caster sugar', '1 egg', '1 tsp vanilla', '210 g plain flour', '½ tsp bicarbonate of soda', '100 g milk chocolate', '6 Kinder bars, chopped'],
    method: ['Cream butter and sugars, beat in egg and vanilla.', 'Fold in flour and bicarb, then the milk chocolate.', 'Bake 10 minutes and press Kinder pieces on top straight away.'],
    note: 'The children\'s favourite. Hide a few for yourself.',
  }),
  cookie('oreo', {
    ...COOKIE_BASE, spices: ['vanilla'],
    ingredients: ['115 g butter, soft', '100 g light brown sugar', '60 g caster sugar', '1 egg', '1 tsp vanilla', '200 g plain flour', '½ tsp bicarbonate of soda', '100 g white chocolate', '10 Oreos, broken'],
    method: ['Cream butter and sugars, beat in egg and vanilla.', 'Fold in flour and bicarb, then white chocolate and Oreos.', 'Bake 11 minutes, pressing half an Oreo on each.'],
    note: 'Dunk in cold milk. Non-negotiable.',
  }),
]

export const CHAI_RECIPES = [
  { id: 'karak', kind: 'chai', name: 'Karak Chai', tint: '#b9814f', spices: ['cardamom', 'saffron'], makes: '2 cups', time: '10 min',
    ingredients: ['2 cups water', '2 tsp strong black tea (Assam)', '4 cardamom pods, crushed', 'A pinch of saffron', '¾ cup evaporated milk', '2–3 tsp sugar'],
    method: ['Boil the water with cardamom and saffron for 2 minutes.', 'Add the tea and boil hard for 3 minutes until very dark.', 'Pour in the milk and sugar and bring up to the boil twice.', 'Strain into small glasses.'],
    note: 'Let it rise and fall twice. That\'s the "karak".' },
  { id: 'masala', kind: 'chai', name: 'Masala Chai', tint: '#a8743f', spices: ['cardamom', 'cinnamon', 'ginger', 'clove'], makes: '2 cups', time: '12 min',
    ingredients: ['1½ cups water', '1 cup whole milk', '2 tsp black tea', '3 cardamom pods', '1 small cinnamon stick', '2 cloves', '2 slices fresh ginger', 'Sugar to taste'],
    method: ['Simmer the water with the crushed spices and ginger for 5 minutes.', 'Add the tea, then the milk and sugar.', 'Simmer gently 3 minutes and strain.'],
    note: 'Crush the spices just before, so the smell fills the kitchen.' },
  { id: 'adeni', kind: 'chai', name: 'Adeni Tea', tint: '#c49364', spices: ['cardamom', 'clove'], makes: '2 cups', time: '10 min',
    ingredients: ['1 cup water', '1 cup milk', '2 tsp black tea', '4 cardamom pods', '2 cloves', 'Sugar to taste'],
    method: ['Boil water with cardamom and cloves.', 'Add tea and sugar, then the milk.', 'Bring up to the boil and strain.'],
    note: 'Sweet, creamy, perfect with a date.' },
  { id: 'kashmiri', kind: 'chai', name: 'Kashmiri Pink Chai', tint: '#d9a3a4', spices: ['cardamom', 'cinnamon', 'pistachio'], makes: '2 cups', time: '25 min',
    ingredients: ['2 tbsp green tea leaves', '2 cups water + 1 cup ice water', '¼ tsp bicarbonate of soda', '2 cardamom pods', '1 cinnamon stick', '2 cups milk', 'Salt or sugar', 'Crushed pistachio'],
    method: ['Boil tea, water, spices and bicarb for 15 minutes until deep red.', 'Add the ice water and whisk hard to aerate.', 'Add the milk and simmer until it turns pink.', 'Top with pistachio.'],
    note: 'The more you whisk, the pinker it gets.' },
  { id: 'mint', kind: 'chai', name: 'Moroccan Mint Tea', tint: '#c6b86a', spices: ['mint'], makes: '1 small pot', time: '8 min',
    ingredients: ['1 tbsp gunpowder green tea', 'A big handful of fresh mint', '2–3 tbsp sugar', 'Boiling water'],
    method: ['Rinse the tea with a splash of boiling water and pour it away.', 'Add mint, sugar and fresh boiling water.', 'Steep 4 minutes, then pour from high up to make a foam.'],
    note: 'Pour from up high. Guests love the show.' },
  { id: 'saffron', kind: 'chai', name: 'Saffron Milk', tint: '#e3b75e', spices: ['saffron', 'cardamom'], makes: '2 cups', time: '8 min',
    ingredients: ['2 cups whole milk', 'A big pinch of saffron', '2 cardamom pods', '1 tbsp honey', 'Chopped almonds'],
    method: ['Soak the saffron in a spoon of warm milk for 5 minutes.', 'Warm the rest of the milk with cardamom.', 'Stir in saffron and honey, top with almonds.'],
    note: 'A cosy one for before bed.' },
]

export const BAKE_RECIPES = [
  { id: 'banana-classic', kind: 'bake', group: 'Banana bread', name: 'Classic Banana Bread', tint: '#b98a4e', spices: ['cinnamon', 'vanilla'], makes: '1 loaf', time: '1 hour 10 min', oven: '170°C (150°C fan)',
    ingredients: ['3 very ripe bananas', '100 g butter, melted', '150 g light brown sugar', '2 eggs', '1 tsp vanilla', '225 g self-raising flour', '1 tsp cinnamon', '½ tsp bicarbonate of soda'],
    method: ['Mash the bananas well.', 'Whisk in butter, sugar, eggs and vanilla.', 'Fold in flour, cinnamon and bicarb.', 'Bake in a lined loaf tin for 55–60 minutes.'],
    note: 'The blacker the bananas, the better the bread.' },
  { id: 'banana-date', kind: 'bake', group: 'Banana bread', name: 'Date & Walnut Banana Bread', tint: '#8f6238', spices: ['cinnamon', 'cardamom'], makes: '1 loaf', time: '1 hour 10 min', oven: '170°C (150°C fan)',
    ingredients: ['3 ripe bananas', '90 ml oil', '120 g dark brown sugar', '2 eggs', '225 g self-raising flour', '½ tsp cardamom', '1 tsp cinnamon', '100 g dates, chopped', '60 g walnuts'],
    method: ['Mash bananas and whisk with oil, sugar and eggs.', 'Fold in flour and spices, then dates and walnuts.', 'Bake 55–60 minutes.'],
    note: 'Lovely for suhoor with a glass of milk.' },
  { id: 'banana-choc', kind: 'bake', group: 'Banana bread', name: 'Chocolate Chip Banana Bread', tint: '#6f4a2c', spices: ['vanilla'], makes: '1 loaf', time: '1 hour 10 min', oven: '170°C (150°C fan)',
    ingredients: ['3 ripe bananas', '100 g butter, melted', '130 g light brown sugar', '2 eggs', '1 tsp vanilla', '225 g self-raising flour', '120 g chocolate chips'],
    method: ['Mash bananas and mix with butter, sugar, eggs and vanilla.', 'Fold in flour and most of the chips.', 'Scatter the rest on top and bake 55 minutes.'],
    note: 'Warm a slice for 10 seconds. Thank us later.' },
  { id: 'cup-vanilla', kind: 'bake', group: 'Cupcakes', name: 'Vanilla Cupcakes', tint: '#efd9b8', spices: ['vanilla'], makes: '12 cupcakes', time: '40 min', oven: '180°C (160°C fan)',
    ingredients: ['125 g butter, soft', '125 g caster sugar', '2 eggs', '1 tsp vanilla', '125 g self-raising flour', '2 tbsp milk', 'Buttercream: 150 g butter, 300 g icing sugar, 1 tsp vanilla'],
    method: ['Cream butter and sugar, beat in eggs and vanilla.', 'Fold in flour and milk.', 'Bake 18–20 minutes and cool fully.', 'Whip the buttercream and pipe a swirl.'],
    note: 'Room-temperature eggs make a lighter sponge.' },
  { id: 'cup-rose', kind: 'bake', group: 'Cupcakes', name: 'Rose & Pistachio Cupcakes', tint: '#e8b7b4', spices: ['rose', 'cardamom', 'pistachio'], makes: '12 cupcakes', time: '40 min', oven: '180°C (160°C fan)',
    ingredients: ['125 g butter, soft', '125 g caster sugar', '2 eggs', '1 tsp rose water', '¼ tsp cardamom', '125 g self-raising flour', 'Rose buttercream and chopped pistachio'],
    method: ['Make as for vanilla cupcakes, adding rose water and cardamom.', 'Bake 18–20 minutes.', 'Top with rose buttercream and pistachio.'],
    note: 'Just a little rose water. It goes a long way.' },
  { id: 'cup-choc', kind: 'bake', group: 'Cupcakes', name: 'Chocolate Fudge Cupcakes', tint: '#5a3322', spices: ['coffee', 'vanilla'], makes: '12 cupcakes', time: '40 min', oven: '180°C (160°C fan)',
    ingredients: ['110 g butter, soft', '150 g caster sugar', '2 eggs', '125 g self-raising flour', '30 g cocoa', '80 ml hot coffee or water', 'Chocolate fudge frosting'],
    method: ['Cream butter and sugar, beat in eggs.', 'Fold in flour and cocoa, then the hot coffee.', 'Bake 18 minutes and frost when cool.'],
    note: 'The hot liquid makes them extra moist.' },
]

export const ALL_RECIPES = [...COOKIE_RECIPES, ...CHAI_RECIPES, ...BAKE_RECIPES]

export const SPICES = [
  { id: 'cinnamon', name: 'Cinnamon', color: '#9a5a2c' },
  { id: 'cardamom', name: 'Cardamom', color: '#8a9a5b' },
  { id: 'saffron', name: 'Saffron', color: '#d98b1f' },
  { id: 'ginger', name: 'Ginger', color: '#c9a35b' },
  { id: 'vanilla', name: 'Vanilla', color: '#3d2a1e' },
  { id: 'rose', name: 'Rose', color: '#c96f78' },
  { id: 'clove', name: 'Clove', color: '#5a3422' },
  { id: 'pistachio', name: 'Pistachio', color: '#93a85a' },
]

export const SECTION_OF = { cookie: 'cookies', chai: 'chai', bake: 'bakes' }
