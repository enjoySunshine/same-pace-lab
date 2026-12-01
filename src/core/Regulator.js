import { Time } from './Time.js';

/**
* Not all components of an AI system need to be updated in each simulation step.
* This class can be used to control the update process by defining how many updates
* should be executed per second.
*
* @author Mugen87
*/
class Regulator {

	/**
	* Constructs a new regulator.
	*
	* @param {Number} updateFrequency - The amount of updates per second.
	*/
	constructor( updateFrequency = 0 ) {

		/**
		* The amount of updates per second.
		* @type {Number}
		* @default 0
		*/
		this.updateFrequency = updateFrequency;

		this._time = new Time();
		this._nextUpdateTime = 0;

	}

	/**
	* Returns true if it is time to allow the next update.
	*
	* If an explicit delta is provided, the regulator uses it instead of measuring the
	* time with its own clock. This makes it possible to drive the regulator with the
	* same step size as the rest of the simulation, e.g. during a replay. The value is
	* expressed in seconds. A delta of zero does not advance the internal time, so the
	* regulator does not change its state.
	*
	* @param {Number} [delta] - An explicit time delta in seconds.
	* @return {Boolean} Whether an update is allowed or not.
	*/
	ready( delta ) {

		if ( delta === 0 ) return false; // a step of zero does not advance time

		this._time.update( delta );

		const elapsedTime = this._time.getElapsed();

		if ( elapsedTime >= this._nextUpdateTime ) {

			this._nextUpdateTime = elapsedTime + ( 1 / this.updateFrequency );

			return true;

		}

		return false;

	}

}

export { Regulator };
