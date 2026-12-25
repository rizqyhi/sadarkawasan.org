// Keep the function on the 1st gen API it was written for
const functions = require('firebase-functions/v1');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const feedgram = require('./feedgram');

// Initialize Firebase
initializeApp()
const db = getFirestore()

/**
 * Fetch Instagram posts and save in Firestore
 */
exports.fetchIgFeed = functions.https.onRequest((request, response) => {
  return feedgram('sadarkawasan')
    .then(data => {
      var feedsRef = db.collection('media-feeds')

      data.map(post => {
        feedsRef.doc(post.shortcode).set(post, { merge: true })
          .then(doc => {
            return post
          })
          .catch(err => {
            console.log(err)
          })
      })

      return response.send(data);
    })
    .catch(err => {
      console.error(err)
    })
});
