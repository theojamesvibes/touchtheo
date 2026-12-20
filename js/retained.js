/**
 * Remembers the last retained payload per mqtt topic, so everything can be
 * published again when the broker or Home Assistant has lost it.
 *
 * Retained messages live in the broker. A broker that restarts without a
 * persistent store (or with a wiped one) forgets the discovery configs and the
 * states, and Home Assistant then shows every entity as unavailable until the
 * kiosk restarts (upstream touchkio#290). This module has no dependencies, so
 * it can be unit tested in plain Node.
 */

const store = new Map();

/**
 * Remembers a retained publication. A topic that is published again keeps its
 * original position, so discovery configs stay ahead of the states that were
 * first published after them.
 *
 * @param {string} topic - The mqtt topic.
 * @param {string|Buffer} payload - The payload that was published.
 * @param {Object} options - The publish options (qos, retain).
 */
const remember = (topic, payload, options) => {
  if (!topic || payload === null || payload === undefined || !options || !options.retain) {
    return;
  }
  store.set(topic, { payload, options });
};

/**
 * Publishes every remembered topic again, in the order of first publication.
 *
 * @param {Function} publish - Called as publish(topic, payload, options).
 * @returns {number} The number of topics that were published.
 */
const republish = (publish) => {
  let count = 0;
  for (const [topic, { payload, options }] of store) {
    publish(topic, payload, options);
    count += 1;
  }
  return count;
};

/**
 * Checks for the Home Assistant birth message (`<discovery>/status` = `online`),
 * which Home Assistant sends when its MQTT integration (re)starts.
 *
 * @param {string} topic - The topic of the received message.
 * @param {string|Buffer} message - The payload of the received message.
 * @param {string} discovery - The discovery prefix, e.g. `homeassistant`.
 * @returns {boolean} Returns true for the birth message.
 */
const isBirth = (topic, message, discovery) => {
  if (!topic || !discovery || message === null || message === undefined) {
    return false;
  }
  return topic === `${discovery}/status` && message.toString().trim() === "online";
};

/**
 * @returns {number} The number of remembered topics.
 */
const size = () => store.size;

/**
 * Forgets everything (used by the unit tests).
 */
const clear = () => store.clear();

module.exports = {
  remember,
  republish,
  isBirth,
  size,
  clear,
};
