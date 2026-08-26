"use strict";

{
	const C3 = globalThis.C3;

	C3.Behaviors.maurovanetti_TwoDotFiveD.Instance = class MyBehaviorInstance extends globalThis.ISDKBehaviorInstanceBase
	{
		constructor()
		{
			super();
			
			this._locked = false;
			this._referenceImagePoint = "0";
			this._deltaZ = 50;
			this._deltaZUnit = 0;
			
			const properties = this._getInitProperties();
			if (properties)
			{
				this._locked = properties[0];
				this._referenceImagePoint = properties[1];				
				this._deltaZ = properties[2];
				this._deltaZUnit = properties[3];
			}

			// Opt-in to getting calls to Tick()
			this._setTicking(true);
		}

		Release()
		{
			super.Release();
		}
		
		SetLocked(b)
		{
			this._locked = b;
			if (!b) {
				this._setTicking(true);
				// Forces a redraw in case the object changes its Z elevation
				this.runtime.UpdateRender(); 
			}
		}

		_IsLocked()
		{
			return this._locked;
		}
		
		_saveToJson()
		{
			return {
				// data to store for savegames
			};
		}

		_loadFromJson(o)
		{
			// load state for savegames
		}
		
		_tick()
		{
			if (!this._zFactor) {
				if (this._deltaZUnit == 0) { // "pc" = percentage of the initial viewport half-height
					this._zFactor = this._deltaZ / 100.0;
				} else {
					this._zFactor = this._deltaZ / (this.instance.layer.getViewport().height / 2);
				}
			}
			// The value of _zFactor is locked at creation time. 
			// If the viewport size changes later, the behavior will not change the visual appearance of the object.
			// This is a design choice to avoid unexpected visual changes during gameplay.

			const imagePointY = this.instance.getImagePoint(this._referenceImagePoint)[1];
			const midScreenY = imagePointY - this.instance.layout.scrollY; // <0 = top, 0 = middle, >0 = bottom
			this.instance.z = midScreenY * this._zFactor;
			if (this._IsLocked()) {
				// No need to update the 2.5D perspective if the object is locked.
				// NB: Usually this means that its screen Y is fixed, not just its world position!
				this._setTicking(false);
			}
		}
	};
}