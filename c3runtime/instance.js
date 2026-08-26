const C3 = globalThis.C3;

C3.Behaviors.maurovanetti_TwoDotFiveD.Instance = class MyBehaviorInstance extends globalThis.ISDKBehaviorInstanceBase
{
	constructor()
	{
		super();
		
		this._locked = false;
		this._referenceImagePoint = "0";
		this._deltaZ = 50;
		
		const properties = this._getInitProperties();
		if (properties)
		{
			this._locked = properties[0];
			this._referenceImagePoint = properties[1];
			this._deltaZ = properties[2];
		}

		this._setTicking(true);
	}

	_release()
	{
		super._release();
	}

	setLocked(b)
	{
		this._locked = !!b;
		
		if (!this._locked)
		{
			this._setTicking(true);
			
			// Force redraw in case the object changes its Z elevation
			if (this.runtime.updateRender)
				this.runtime.updateRender();
			else if (this.runtime.UpdateRender)
				this.runtime.UpdateRender();
		}
	}

	_isLocked()
	{
		return this._locked;
	}

	// Aliases for SDK v1 script interface compatibility
	SetLocked(b) { this.setLocked(b); }
	IsLocked() { return this._isLocked(); }

	_saveToJson()
	{
		return {};
	}

	_loadFromJson(o)
	{
	}

	_tick()
	{
		const wi = this._inst.GetWorldInfo();
		const sdkInst = this._inst._sdkInst || this._inst;
		const imagePoint = sdkInst.GetImagePoint
			? sdkInst.GetImagePoint(this._referenceImagePoint)
			: [0, wi.GetY()];
		const imagePointY = imagePoint[1];
		const midScreenY = imagePointY - wi.GetLayout().GetScrollY();
		const k = midScreenY / (wi.GetLayer().GetViewport().height() / 2); // -1 = top, 0 = middle, +1 = bottom
		wi.SetZElevation(k * this._deltaZ);
		
		if (this._isLocked())
		{
			// No need to update the 2.5D perspective if the object is locked.
			// NB: Usually this means that its screen Y is fixed, not just its world position!
			this._setTicking(false);
		}
	}
};